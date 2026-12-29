// Publications, clients and industries: public lists plus admin create, edit and delete.
const crypto = require('crypto');
const express = require('express');
const stores = require('../data/stores');
const seed = require('../data/seedData');
const { pdfUpload, logoUpload, photoUpload } = require('./uploads');

const LIBRARY_CATEGORIES = [...new Set(seed.libraryResources.map((r) => r.category))];

const makeId = (name, prefix) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || `${prefix}-${crypto.randomUUID()}`;

// Trimmed text values for the listed keys; keys missing from the form stay missing
const readText = (body = {}, limits) => {
  const fields = {};
  for (const [key, max] of Object.entries(limits)) {
    if (typeof body[key] !== 'string') continue;
    fields[key] = body[key].trim();
    if (fields[key].length > max) throw new Error(`The ${key} is too long (${max} characters at most).`);
  }
  return fields;
};

const formatSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

// Each resource describes how its form becomes columns. `readForm` throws an Error the admin can read.
const RESOURCES = {
  library: {
    label: 'Publication',
    store: stores.library,
    upload: pdfUpload,
    fileColumn: 'downloadUrl',
    readForm: (req) => {
      const fields = readText(req.body, { title: 500, category: 255, description: 20000, publishedDate: 10 });
      if (fields.title === '') throw new Error('Title is required.');
      if ('category' in fields && !LIBRARY_CATEGORIES.includes(fields.category)) throw new Error('Choose a category from the list.');
      if ('publishedDate' in fields) {
        const isDate = /^\d{4}-\d{2}-\d{2}$/.test(fields.publishedDate) && !Number.isNaN(Date.parse(fields.publishedDate));
        if (!isDate) throw new Error('Published date is not valid.');
        fields.year = fields.publishedDate.slice(0, 4);
      }
      if (req.file) Object.assign(fields, { format: 'PDF Document', size: formatSize(req.file.size) });
      return fields;
    },
    required: ['title', 'category'],
    build: (fields) => {
      const today = new Date().toISOString().slice(0, 10);
      return {
        id: `res-${Date.now()}`, description: '', format: 'PDF Document', size: '',
        downloadUrl: '#', publishedDate: today, year: today.slice(0, 4), ...fields
      };
    }
  },

  clients: {
    label: 'Client',
    store: stores.clients,
    upload: logoUpload,
    fileColumn: 'logo',
    readForm: async (req) => {
      const fields = readText(req.body, { name: 255, category: 255 });
      if (fields.name === '') throw new Error('Name is required.');
      if ('category' in fields) {
        const known = (await stores.industries.list()).some((industry) => industry.categories.includes(fields.category));
        if (!known) throw new Error('Choose an industry from the list.');
      }
      return fields;
    },
    required: ['name', 'category'],
    build: (fields) => ({ id: makeId(fields.name, 'client'), priority: '2nd', logo: null, ...fields })
  },

  industries: {
    label: 'Industry',
    store: stores.industries,
    upload: photoUpload,
    fileColumn: 'image',
    readForm: (req) => {
      const { services, position, ...fields } = readText(req.body, { name: 255, description: 2000, services: 5000, position: 4 });
      if (fields.name === '') throw new Error('Name is required.');
      // One service per line
      if (services !== undefined) fields.services = services.split('\n').map((line) => line.trim()).filter(Boolean);
      if (position !== undefined) {
        if (!/^\d+$/.test(position)) throw new Error('Position must be a whole number.');
        fields.position = Number(position);
      }
      return fields;
    },
    required: ['name'],
    build: (fields) => {
      const id = makeId(fields.name, 'industry');
      return { id, description: '', services: [], categories: [id], image: null, position: 99, ...fields };
    },
    // Clients point at an industry through `category`, so it must be empty first
    beforeDelete: async (industry) => {
      const count = (await stores.clients.list()).filter((client) => industry.categories.includes(client.category)).length;
      if (count) throw new Error(`Move or delete its ${count} client${count === 1 ? '' : 's'} first.`);
    }
  }
};

module.exports = (verifyAdminAuth) => {
  const router = express.Router();

  for (const [name, resource] of Object.entries(RESOURCES)) {
    const { label, store, upload, fileColumn, readForm, required, build, beforeDelete } = resource;

    router.get(`/${name}`, async (req, res) => {
      let list;
      try {
        list = await store.list();
      } catch (err) {
        console.error(`Could not read ${name}, using seed data:`, err.message);
        list = name === 'library' ? seed.libraryResources : seed[name];
      }
      const { category, year, search } = req.query;
      if (category && category !== 'All') list = list.filter((row) => row.category === category);
      if (year && year !== 'All') list = list.filter((row) => String(row.year) === year);
      if (search) {
        const q = String(search).toLowerCase();
        list = list.filter((row) => [row.title, row.name, row.description, row.category].some((text) => (text || '').toLowerCase().includes(q)));
      }
      res.json({ success: true, count: list.length, data: list });
    });

    // Refuses the request and throws away the file that came with it
    const fail = (req, res, status, message) => {
      upload.discard(req.fileUrl);
      res.status(status).json({ success: false, message });
    };

    const parseForm = async (req, res, next) => {
      try {
        req.fields = await readForm(req);
        if (req.fileUrl) req.fields[fileColumn] = req.fileUrl;
        next();
      } catch (err) {
        fail(req, res, 400, err.message);
      }
    };

    router.post(`/${name}`, verifyAdminAuth, upload.receive, parseForm, async (req, res) => {
      const missing = required.filter((key) => !req.fields[key]);
      if (missing.length) return fail(req, res, 400, `Please fill in: ${missing.join(', ')}.`);
      try {
        const row = build(req.fields);
        if (await store.find(row.id)) return fail(req, res, 409, `${label} "${row.name || row.title}" already exists.`);
        await store.create(row);
        res.status(201).json({ success: true, message: `${label} added.`, data: row });
      } catch (err) {
        fail(req, res, 500, err.message);
      }
    });

    router.put(`/${name}/:id`, verifyAdminAuth, upload.receive, parseForm, async (req, res) => {
      if (Object.keys(req.fields).length === 0) return fail(req, res, 400, 'Nothing to update.');
      try {
        const current = await store.find(req.params.id);
        if (!current) return fail(req, res, 404, `${label} not found.`);
        await store.update(current.id, req.fields);
        if (req.fileUrl) upload.discard(current[fileColumn]);
        res.json({ success: true, message: `${label} saved.`, data: { ...current, ...req.fields } });
      } catch (err) {
        fail(req, res, 500, err.message);
      }
    });

    router.delete(`/${name}/:id`, verifyAdminAuth, async (req, res) => {
      if (!stores.canSave()) {
        return res.status(503).json({ success: false, message: 'Nothing was deleted: this server has no database connected.' });
      }
      try {
        const current = await store.find(req.params.id);
        if (!current) return res.status(404).json({ success: false, message: `${label} not found.` });
        try {
          await beforeDelete?.(current);
        } catch (err) {
          return res.status(409).json({ success: false, message: err.message });
        }
        await store.remove(current.id);
        upload.discard(current[fileColumn]);
        res.json({ success: true, message: `${label} deleted.` });
      } catch (err) {
        res.status(500).json({ success: false, message: err.message });
      }
    });
  }

  return router;
};
