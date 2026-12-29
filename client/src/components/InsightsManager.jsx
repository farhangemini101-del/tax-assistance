import React, { useState } from 'react';
import { ExternalLink, FileText, Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { DELETE_BUTTON, FIELD, FORM, PDF_RULES, PRIMARY_BUTTON, SMALL_BUTTON, checkFile, readForm, useAdminSend } from './adminKit';
import { TOPICS, byNewest, formatDate, pdfUrlOf } from './insights';

function PublicationForm({ topic, resource, busy, onSave, onCancel }) {
  const [error, setError] = useState('');
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time

  const submit = (e) => {
    e.preventDefault();
    const result = readForm(e.target, 'pdf', PDF_RULES);
    setError(result.problem || '');
    if (result.form) onSave(result.form);
  };

  return (
    <form onSubmit={submit} className={FORM}>
      <label className="sm:col-span-2">
        Title *
        <input name="title" required maxLength={500} defaultValue={resource?.title} className={FIELD} />
      </label>
      <label>
        Category *
        <select name="category" defaultValue={resource?.category} className={FIELD}>
          {topic.categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label>
        Published date *
        <input name="publishedDate" type="date" required defaultValue={resource?.publishedDate?.slice(0, 10) || today} className={FIELD} />
      </label>
      <label className="sm:col-span-2">
        Description
        <textarea name="description" rows={4} defaultValue={resource?.description} className={FIELD}></textarea>
      </label>
      <label className="sm:col-span-2">
        {resource && pdfUrlOf(resource) ? 'Replace PDF' : 'PDF file'} (up to {PDF_RULES.maxMb} MB)
        <input name="pdf" type="file" accept="application/pdf,.pdf" className={FIELD} />
      </label>
      {error && <p role="alert" className="sm:col-span-2 text-red-700">{error}</p>}
      <div className="sm:col-span-2 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={SMALL_BUTTON}>
          Cancel
        </button>
        <button type="submit" disabled={busy} className={PRIMARY_BUTTON}>
          {busy ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  );
}

// Admin panel for the publications and PDFs on /tax-insights and /regulatory-insights.
export default function InsightsManager({ resources, ...actions }) {
  const [topicId, setTopicId] = useState('tax');
  const [editing, setEditing] = useState(null); // null | 'new' | publication id
  const { send, busyId, error, setError } = useAdminSend(actions);

  const topic = TOPICS[topicId];
  const inTopic = (id) => resources.filter((r) => TOPICS[id].categories.includes(r.category));
  const items = inTopic(topicId).sort(byNewest);

  const save = async (id, method, form) => {
    if (await send(id, id === 'new' ? 'library' : `library/${id}`, method, form)) setEditing(null);
  };

  const uploadPdf = (resource, input) => {
    const file = input.files[0];
    input.value = ''; // Lets the same file be chosen again
    if (!file) return;
    const problem = checkFile(file, PDF_RULES);
    if (problem) return setError(problem);
    const form = new FormData();
    form.append('pdf', file);
    save(resource.id, 'PUT', form);
  };

  const remove = (resource) => {
    if (window.confirm(`Delete "${resource.title}" and its PDF? This cannot be undone.`)) save(resource.id, 'DELETE');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-xl font-extrabold text-slate-900">Tax &amp; Regulatory Insights</h4>
          <p className="text-sm text-slate-600">Upload and manage the PDFs shown on these two pages.</p>
        </div>
        <button
          type="button"
          onClick={() => setEditing('new')}
          className={`${PRIMARY_BUTTON} self-start sm:self-auto`}
        >
          <Plus className="w-4 h-4" />
          Add publication
        </button>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Page">
        {Object.entries(TOPICS).map(([id, { title }]) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === topicId}
            onClick={() => {
              setTopicId(id);
              setEditing(null);
              setError('');
            }}
            className={`px-4 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
              id === topicId ? 'bg-navy text-white' : 'bg-ice text-brand hover:bg-ice-strong'
            }`}
          >
            {title} ({inTopic(id).length})
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm font-bold text-red-800">
          {error}
        </p>
      )}

      {editing === 'new' && (
        <PublicationForm topic={topic} busy={busyId === 'new'} onSave={(form) => save('new', 'POST', form)} onCancel={() => setEditing(null)} />
      )}

      <div className="space-y-3">
        {items.length === 0 && <p className="py-8 text-center text-sm text-slate-600">No publications on this page yet.</p>}
        {items.map((resource) => {
          const pdfUrl = pdfUrlOf(resource);
          const busy = busyId === resource.id;
          if (editing === resource.id) {
            return (
              <PublicationForm
                key={resource.id}
                topic={topic}
                resource={resource}
                busy={busy}
                onSave={(form) => save(resource.id, 'PUT', form)}
                onCancel={() => setEditing(null)}
              />
            );
          }
          return (
            <article key={resource.id} className="p-4 rounded-2xl border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-slate-600">
                  {resource.category} · {formatDate(resource)}
                </p>
                <h5 className="mt-0.5 text-sm font-bold text-slate-900">{resource.title}</h5>
                <p className="mt-1 flex items-center gap-1.5 text-xs">
                  <FileText className={`w-3.5 h-3.5 shrink-0 ${pdfUrl ? 'text-brand-green' : 'text-slate-400'}`} aria-hidden="true" />
                  {pdfUrl ? (
                    <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-green hover:underline">
                      PDF uploaded{resource.size && ` (${resource.size})`}
                    </a>
                  ) : (
                    <span className="text-slate-600">No PDF yet. The page shows the Firm Profile instead.</span>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <label className={`${SMALL_BUTTON} focus-within:outline-2 focus-within:outline-brand-sky ${busy ? 'opacity-50 pointer-events-none' : ''}`}>
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  {busy ? 'Working…' : pdfUrl ? 'Replace PDF' : 'Upload PDF'}
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    aria-label={`PDF for ${resource.title}`}
                    disabled={busy}
                    onChange={(e) => uploadPdf(resource, e.target)}
                    className="sr-only"
                  />
                </label>
                <button type="button" onClick={() => setEditing(resource.id)} className={SMALL_BUTTON}>
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  Edit
                </button>
                <a href={`/library/${resource.id}`} target="_blank" rel="noopener noreferrer" className={SMALL_BUTTON}>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  View
                </a>
                <button type="button" disabled={busy} onClick={() => remove(resource)} className={DELETE_BUTTON}>
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
