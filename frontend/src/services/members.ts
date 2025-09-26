export async function getMembers(departament?: string) {
   const res = await fetch(`http://localhost:3000/api/users${departament ? `?departament=${encodeURIComponent(departament)}` : ''}`);
   if (!res.ok) throw new Error('Failed to fetch members');
   return await res.json();
}

export async function createMember(name: string, departament: string) {
   const res = await fetch('http://localhost:3000/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, departament })
   });
   if (!res.ok) throw new Error('Failed to create member');
   return await res.json();
}