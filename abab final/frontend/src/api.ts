const API = 'http://localhost:3000';

export async function apiPost(path: string, body: any, token?: string) {
  const res = await fetch(API + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = Array.isArray(data.message) ? data.message[0] : data.message;
    throw new Error(msg || 'Something went wrong');
  }
  return data;
}

export async function apiGet(path: string, token: string) {
  const res = await fetch(API + path, {
    headers: { Authorization: 'Bearer ' + token },
  });
  if (!res.ok) throw new Error('Failed to load');
  return res.json();
}
