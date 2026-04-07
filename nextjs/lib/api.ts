const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

async function apiFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API}${path}`, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || 'Request failed');
  }
  return res.json();
}

export function getVideos() {
  return apiFetch('/videos');
}

export function getPopularVideos() {
  return apiFetch('/videos/popular');
}

export function getVideo(id: number) {
  return apiFetch(`/videos/${id}`);
}

export function getPopularLivestreams() {
  return apiFetch('/livestreams/popular');
}

export function getLivestream(id: number) {
  return apiFetch(`/livestreams/${id}`);
}

export function getComments(videoId: number) {
  return apiFetch(`/videos/${videoId}/comments`);
}

export function postComment(videoId: number, content: string, token: string) {
  return apiFetch(`/videos/${videoId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ content }),
  });
}

export function login(email: string, password: string) {
  return apiFetch('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
}

export function register(email: string, password: string, username: string) {
  return apiFetch('/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, username }),
  });
}

export function getMe(token: string) {
  return apiFetch('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function uploadVideo(formData: FormData, token: string) {
  return apiFetch('/videos/upload', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
}

export function createLivestream(data: object, token: string) {
  return apiFetch('/livestreams', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

export const GOOGLE_LOGIN_URL = `${API}/auth/google`;
