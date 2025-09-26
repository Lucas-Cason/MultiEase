export async function getDepartaments() {
   const res = await fetch('http://localhost:3000/api/departament');
   if (!res.ok) throw new Error('Failed to fetch departments');
   return res.json();
}