export interface DbCategory {
  id: number;
  name: string;
  iconUrl: string;
  nameKey: string;
}

export async function fetchCategories(): Promise<DbCategory[]> {
  const res = await fetch('http://localhost:3001/categories', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }

  return await res.json();
}