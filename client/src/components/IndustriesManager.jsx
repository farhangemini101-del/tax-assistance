import React, { useState } from 'react';
import { ExternalLink, Image, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  DELETE_BUTTON,
  FIELD,
  FORM,
  LOGO_RULES,
  PHOTO_RULES,
  PRIMARY_BUTTON,
  SMALL_BUTTON,
  readForm,
  useAdminSend
} from './adminKit';

const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp';

function FormActions({ busy, problem, onCancel }) {
  return (
    <>
      {problem && <p role="alert" className="sm:col-span-2 text-red-700">{problem}</p>}
      <div className="sm:col-span-2 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={SMALL_BUTTON}>
          Cancel
        </button>
        <button type="submit" disabled={busy} className={PRIMARY_BUTTON}>
          {busy ? 'Saving…' : 'Save'}
        </button>
      </div>
    </>
  );
}

function IndustryForm({ industry, nextPosition, busy, onSave, onCancel }) {
  const [problem, setProblem] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const result = readForm(e.target, 'image', PHOTO_RULES);
    setProblem(result.problem || '');
    if (result.form) onSave(result.form);
  };

  return (
    <form onSubmit={submit} className={FORM}>
      <label>
        Industry name *
        <input name="name" required maxLength={255} defaultValue={industry?.name} className={FIELD} />
      </label>
      <label>
        Position in the list *
        <input name="position" type="number" min="1" max="999" required defaultValue={industry?.position ?? nextPosition} className={FIELD} />
      </label>
      <label className="sm:col-span-2">
        Short description
        <textarea name="description" rows={2} maxLength={2000} defaultValue={industry?.description} className={FIELD}></textarea>
      </label>
      <label className="sm:col-span-2">
        Services, one per line
        <textarea name="services" rows={6} maxLength={5000} defaultValue={industry?.services.join('\n')} className={FIELD}></textarea>
      </label>
      <label className="sm:col-span-2">
        {industry?.image ? 'Replace photo' : 'Photo'} (wide JPG, PNG or WebP, up to {PHOTO_RULES.maxMb} MB)
        <input name="image" type="file" accept={IMAGE_ACCEPT} className={FIELD} />
      </label>
      <FormActions busy={busy} problem={problem} onCancel={onCancel} />
    </form>
  );
}

function ClientForm({ client, industry, industries, busy, onSave, onCancel }) {
  const [problem, setProblem] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const result = readForm(e.target, 'logo', LOGO_RULES);
    setProblem(result.problem || '');
    if (result.form) onSave(result.form);
  };

  // An industry can cover several older categories; keep the client's own one when it has not moved
  const valueOf = (item) => (client && item.categories.includes(client.category) ? client.category : item.categories[0]);

  return (
    <form onSubmit={submit} className={FORM}>
      <label>
        Client name *
        <input name="name" required maxLength={255} defaultValue={client?.name} className={FIELD} />
      </label>
      <label>
        Industry *
        <select name="category" defaultValue={valueOf(industry)} className={FIELD}>
          {industries.map((item) => (
            <option key={item.id} value={valueOf(item)}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        {client?.logo ? 'Replace logo' : 'Logo'} (JPG, PNG or WebP, up to {LOGO_RULES.maxMb} MB). Without one, the name is shown.
        <input name="logo" type="file" accept={IMAGE_ACCEPT} className={FIELD} />
      </label>
      <FormActions busy={busy} problem={problem} onCancel={onCancel} />
    </form>
  );
}

// Admin panel for the Industries page: its industries and the clients listed under each.
export default function IndustriesManager({ industries, clients, ...actions }) {
  const { send, busyId, error, setError } = useAdminSend(actions);
  const [selectedId, setSelectedId] = useState(null);
  const [editing, setEditing] = useState(null); // null | 'new-industry' | 'industry' | 'new-client' | client id

  const sorted = [...industries].sort((a, b) => a.position - b.position);
  const selected = sorted.find((industry) => industry.id === selectedId) || sorted[0];
  const clientsOf = (industry) => clients.filter((client) => industry.categories.includes(client.category));

  const save = async (busyKey, path, method, form) => {
    if (await send(busyKey, path, method, form)) setEditing(null);
  };
  const stopEditing = () => setEditing(null);

  const removeIndustry = async () => {
    if (!window.confirm(`Delete the industry "${selected.name}"? This cannot be undone.`)) return;
    if (await send('industry', `industries/${selected.id}`, 'DELETE')) setSelectedId(null);
  };
  const removeClient = (client) => {
    if (window.confirm(`Delete "${client.name}"? This cannot be undone.`)) send(client.id, `clients/${client.id}`, 'DELETE');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-xl font-extrabold text-slate-900">Industries &amp; Clients</h4>
          <p className="text-sm text-slate-600">Everything shown on the Industries page. Choose an industry to edit it and its clients.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="/clients" target="_blank" rel="noopener noreferrer" className={SMALL_BUTTON}>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            View page
          </a>
          <button type="button" onClick={() => setEditing('new-industry')} className={PRIMARY_BUTTON}>
            <Plus className="w-4 h-4" aria-hidden="true" />
            Add industry
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm font-bold text-red-800">
          {error}
        </p>
      )}

      {editing === 'new-industry' && (
        <IndustryForm
          nextPosition={sorted.length + 1}
          busy={busyId === 'industry'}
          onSave={(form) => save('industry', 'industries', 'POST', form)}
          onCancel={stopEditing}
        />
      )}

      <div className="flex flex-wrap gap-2" role="group" aria-label="Industry">
        {sorted.map((industry) => (
          <button
            key={industry.id}
            type="button"
            aria-pressed={industry.id === selected.id}
            onClick={() => {
              setSelectedId(industry.id);
              setEditing(null);
              setError('');
            }}
            className={`px-4 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
              industry.id === selected.id ? 'bg-navy text-white' : 'bg-ice text-brand hover:bg-ice-strong'
            }`}
          >
            {industry.name} ({clientsOf(industry).length})
          </button>
        ))}
      </div>

      {selected && (
        <React.Fragment key={selected.id}>
          {editing === 'industry' ? (
            <IndustryForm
              industry={selected}
              busy={busyId === 'industry'}
              onSave={(form) => save('industry', `industries/${selected.id}`, 'PUT', form)}
              onCancel={stopEditing}
            />
          ) : (
            <article className="p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-5">
              {selected.image && <img src={selected.image} alt="" className="w-full md:w-60 aspect-[16/10] rounded-xl object-cover shrink-0" />}
              <div className="min-w-0 flex-1">
                <h5 className="text-base font-bold text-slate-900">{selected.name}</h5>
                <p className="mt-1 text-sm text-slate-700">{selected.description}</p>
                <ul className="mt-2 list-disc pl-5 text-sm text-slate-600">
                  {selected.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2 self-start shrink-0">
                <button type="button" onClick={() => setEditing('industry')} className={SMALL_BUTTON}>
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  Edit
                </button>
                <button type="button" disabled={busyId === 'industry'} onClick={removeIndustry} className={DELETE_BUTTON}>
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          )}

          <div className="flex items-center justify-between gap-4">
            <h5 className="text-base font-bold text-slate-900">Clients in {selected.name}</h5>
            <button type="button" onClick={() => setEditing('new-client')} className={PRIMARY_BUTTON}>
              <Plus className="w-4 h-4" aria-hidden="true" />
              Add client
            </button>
          </div>

          {editing === 'new-client' && (
            <ClientForm
              industry={selected}
              industries={sorted}
              busy={busyId === 'client'}
              onSave={(form) => save('client', 'clients', 'POST', form)}
              onCancel={stopEditing}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {clientsOf(selected).length === 0 && <p className="lg:col-span-2 py-6 text-center text-sm text-slate-600">No clients in this industry yet.</p>}
            {clientsOf(selected).map((client) =>
              editing === client.id ? (
                <div key={client.id} className="lg:col-span-2">
                  <ClientForm
                    client={client}
                    industry={selected}
                    industries={sorted}
                    busy={busyId === client.id}
                    onSave={(form) => save(client.id, `clients/${client.id}`, 'PUT', form)}
                    onCancel={stopEditing}
                  />
                </div>
              ) : (
                <article key={client.id} className="p-3 rounded-xl border border-slate-200 flex flex-wrap items-center gap-3">
                  <span className="flex w-20 h-14 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5">
                    {client.logo ? (
                      <img src={client.logo} alt="" className="max-w-full max-h-full object-contain" />
                    ) : (
                      <Image className="w-5 h-5 text-slate-400" aria-label="No logo" />
                    )}
                  </span>
                  <h6 className="min-w-[120px] flex-1 text-sm font-bold text-slate-900">{client.name}</h6>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setEditing(client.id)} aria-label={`Edit ${client.name}`} className={SMALL_BUTTON}>
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      Edit
                    </button>
                    <button type="button" disabled={busyId === client.id} onClick={() => removeClient(client)} aria-label={`Delete ${client.name}`} className={DELETE_BUTTON}>
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              )
            )}
          </div>
        </React.Fragment>
      )}
    </div>
  );
}
