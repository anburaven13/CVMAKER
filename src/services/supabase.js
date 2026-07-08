// This file previously used Supabase. It now uses our custom Vercel backend.
// We kept the file name and function signatures to avoid breaking the rest of the app.

export const isSupabaseConfigured = true; // Always true now since we rely on our own backend

export async function uploadImage(userId, file, folder = 'profiles') {
  if (!userId) {
    const { fileToDataUrl } = await import('../utils/storage');
    return fileToDataUrl(file);
  }

  const response = await fetch(`/api/upload?filename=${encodeURIComponent(file.name)}&folder=${encodeURIComponent(folder)}`, {
    method: 'POST',
    body: file,
  });

  if (!response.ok) throw new Error('Upload failed');
  const data = await response.json();
  return data.url;
}

export async function saveResumeToDb(userId, resume, id = null) {
  if (!userId) return { id: 'local', data: resume };

  const payload = {
    id,
    user_id: userId,
    title: resume.meta?.title || 'My Resume',
    data: resume,
    score: resume.meta?.score || 0,
  };

  const response = await fetch('/api/resumes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) throw new Error('Save failed');
  const result = await response.json();
  return result.data;
}

export async function fetchUserResumes(userId) {
  if (!userId) return [];

  const response = await fetch('/api/resumes');
  if (!response.ok) return [];
  const result = await response.json();
  return result.data || [];
}
