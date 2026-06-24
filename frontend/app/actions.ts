'use server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000';

export async function getTodos(filter = 'all', search = '') {
  try {
    const params = new URLSearchParams();
    if (filter !== 'all') params.append('filter', filter);
    if (search) params.append('search', search);

    const res = await fetch(`${BACKEND_URL}/todos?${params.toString()}`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("FastAPI 연결 실패:", error);
    return [];
  }
}