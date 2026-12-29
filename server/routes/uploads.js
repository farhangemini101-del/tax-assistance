// File uploads from the admin panel: publication PDFs, client logos and industry photos.
const fs = require('fs');
const os = require('os');
const path = require('path');
const multer = require('multer');
const { canSave } = require('../data/createStore');

const isVercel = Boolean(process.env.VERCEL);
const uploadDir = isVercel ? path.join(os.tmpdir(), 'uploads') : path.join(__dirname, '../uploads');

// Checked against the first bytes of the file, because a name or MIME type can lie
const isPdf = (head) => head.includes('%PDF-');
const isImage = (head) =>
  head.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ||
  head.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])) ||
  (head.toString('latin1', 0, 4) === 'RIFF' && head.toString('latin1', 8, 12) === 'WEBP');

const KINDS = {
  pdf: { extensions: ['.pdf'], check: isPdf, wrongType: 'Only PDF files can be uploaded.', broken: 'This file is not a valid PDF.' },
  image: {
    extensions: ['.jpg', '.jpeg', '.png', '.webp'],
    check: isImage,
    wrongType: 'Only JPG, PNG or WebP images can be uploaded.',
    broken: 'This file is not a valid JPG, PNG or WebP image.'
  }
};

// One upload field that saves into its own folder under /uploads.
function createUpload({ field, folder, kind, limitMb }) {
  const { extensions, check, wrongType, broken } = KINDS[kind];
  const dir = path.join(uploadDir, folder);
  const urlPrefix = `/uploads/${folder}/`;

  const single = multer({
    storage: multer.diskStorage({
      destination: (req, file, cb) => fs.mkdir(dir, { recursive: true }, (err) => cb(err, dir)),
      filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const name = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 80);
        cb(null, `${name || 'file'}_${Date.now()}${ext.toLowerCase()}`);
      }
    }),
    limits: { fileSize: limitMb * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) => {
      if (extensions.includes(path.extname(file.originalname).toLowerCase())) cb(null, true);
      else cb(new Error(wrongType));
    }
  }).single(field);

  // Middleware. Answers with a readable message when the file is refused, and sets req.fileUrl when it is kept.
  const receive = (req, res, next) => {
    if (!canSave()) {
      return res.status(503).json({ success: false, message: 'Nothing was saved: this server has no database connected.' });
    }
    single(req, res, (err) => {
      if (err) {
        const message = err.code === 'LIMIT_FILE_SIZE' ? `The file is larger than ${limitMb} MB.` : err.message;
        return res.status(400).json({ success: false, message });
      }
      if (!req.file) return next();

      const refuse = (status, message) => {
        fs.unlink(req.file.path, () => {});
        return res.status(status).json({ success: false, message });
      };
      if (isVercel) return refuse(503, 'File uploads need a server with permanent storage; Vercel does not keep files.');

      const head = Buffer.alloc(1024);
      const fd = fs.openSync(req.file.path, 'r');
      fs.readSync(fd, head, 0, head.length, 0);
      fs.closeSync(fd);
      if (!check(head)) return refuse(400, broken);

      req.fileUrl = urlPrefix + req.file.filename;
      next();
    });
  };

  // Deletes only files uploaded here; any other link is left alone
  const discard = (url) => {
    if (!url || !url.startsWith(urlPrefix)) return;
    fs.unlink(path.join(dir, path.basename(url)), (err) => {
      if (err && err.code !== 'ENOENT') console.warn('Could not delete old file:', err.message);
    });
  };

  return { receive, discard };
}

module.exports = {
  pdfUpload: createUpload({ field: 'pdf', folder: 'library', kind: 'pdf', limitMb: 25 }),
  logoUpload: createUpload({ field: 'logo', folder: 'clients', kind: 'image', limitMb: 5 }),
  photoUpload: createUpload({ field: 'image', folder: 'industries', kind: 'image', limitMb: 8 })
};
