import { STORAGE_KEYS } from './constants'

export function loadFromStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function loadResumeDraft() {
  return loadFromStorage(STORAGE_KEYS.RESUME_DRAFT, null)
}

export function saveResumeDraft(resume) {
  return saveToStorage(STORAGE_KEYS.RESUME_DRAFT, {
    ...resume,
    meta: { ...resume.meta, updatedAt: new Date().toISOString() },
  })
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
