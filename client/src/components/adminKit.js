import { useState } from 'react';

// Shared by the admin content panels (InsightsManager, IndustriesManager).
export const FIELD = 'mt-1 w-full px-3 py-2.5 text-sm font-normal border border-slate-300 rounded-lg bg-white text-slate-900';
export const SMALL_BUTTON =
  'inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:border-brand hover:text-brand transition cursor-pointer disabled:opacity-50 disabled:cursor-wait';
export const DELETE_BUTTON = `${SMALL_BUTTON} hover:border-red-600! hover:text-red-700!`;
export const PRIMARY_BUTTON =
  'inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white text-xs font-bold transition cursor-pointer disabled:opacity-60 disabled:cursor-wait';
export const FORM = 'p-4 sm:p-5 rounded-2xl bg-ice border border-ice-strong grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-bold text-slate-800';

// Size and type limits match server/routes/uploads.js
export function checkFile(file, { pattern, types, maxMb }) {
  if (!pattern.test(file.name)) return `Only ${types} files can be uploaded.`;
  if (file.size > maxMb * 1024 * 1024) return `The file is larger than ${maxMb} MB.`;
  return '';
}

export const PDF_RULES = { pattern: /\.pdf$/i, types: 'PDF', maxMb: 25 };
export const LOGO_RULES = { pattern: /\.(jpe?g|png|webp)$/i, types: 'JPG, PNG or WebP', maxMb: 5 };
export const PHOTO_RULES = { ...LOGO_RULES, maxMb: 8 };

// Reads a form with one file input. Returns { form } or { problem }.
export function readForm(element, fileField, rules) {
  const form = new FormData(element);
  const file = form.get(fileField);
  if (!file?.size) {
    form.delete(fileField);
    return { form };
  }
  const problem = checkFile(file, rules);
  return problem ? { problem } : { form };
}

// Sends admin changes and keeps track of the busy item and the last error.
export function useAdminSend({ getToken, onChanged, onUnauthorized }) {
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');

  // Resolves to true when the change was saved. `busyKey` marks the item being changed.
  const send = async (busyKey, path, method, body) => {
    setBusyId(busyKey);
    setError('');
    try {
      const res = await fetch(`/api/${path}`, { method, headers: { Authorization: `Bearer ${getToken()}` }, body });
      if (res.status === 401) {
        onUnauthorized();
        return false;
      }
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      onChanged(data.message);
      return true;
    } catch (err) {
      setError(`Not saved. ${err.message}`);
      return false;
    } finally {
      setBusyId(null);
    }
  };

  return { send, busyId, error, setError };
}
