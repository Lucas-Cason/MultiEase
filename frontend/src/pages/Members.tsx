import { useEffect, useState } from 'react';
import { getMembers, createMember } from '../services/members';
import { getDepartaments } from '../services/departaments';
import './styles/Members.css';

interface Member {
  id: number;
  name: string;
  departament: string;
}

interface Departament {
  id: number;
  name: string;
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [departaments, setDepartaments] = useState<Departament[]>([]);
  const [name, setName] = useState('');
  const [departamentCreate, setDepartamentCreate] = useState('');
  const [departamentFilter, setDepartamentFilter] = useState('');

  useEffect(() => {
    getMembers()
      .then(setMembers)
      .catch(console.error);

    getDepartaments()
      .then(data => {
        setDepartaments(data);
      })
      .catch(console.error);
  }, []);

  async function handleCreate() {
    try {
      if (!name.trim()) {
        alert('Digite um nome');
        return;
      }
      if (!departamentCreate) {
        alert('Selecione um departamento');
        return;
      }

      await createMember(name.trim(), departamentCreate);
      alert('Membro criado com sucesso');

      setName('');
      setDepartamentCreate('');
      setMembers(await getMembers());
    } catch (err) {
      console.error(err);
      alert('Erro ao criar membro');
    }
  }

  const filteredMembers = departamentFilter
    ? members.filter(m => m.departament === departamentFilter)
    : [];

  return (
    <div className="members-page">
      <div className="members-section">
        <h2>Cadastrar</h2>

        <div className="form-group">
          <label htmlFor="memberName">Nome:</label>
          <input
            id="memberName"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="departamentCreate">Setor:</label>
          <select
            id="departamentCreate"
            value={departamentCreate}
            onChange={e => setDepartamentCreate(e.target.value)}
          >
            <option value="">Selecione um setor</option>
            {departaments.map(dep => (
              <option key={dep.id} value={dep.name}>
                {dep.name}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleCreate}>Cadastrar</button>
      </div>

      <div className="members-section">
        <h2>Lista</h2>

        <div className="form-group">
          <label htmlFor="departamentFilter">Setor:</label>
          <select
            id="departamentFilter"
            value={departamentFilter}
            onChange={e => setDepartamentFilter(e.target.value)}
          >
            <option value="">Escolha um setor</option>
            {departaments.map(dep => (
              <option key={dep.id} value={dep.name}>
                {dep.name}
              </option>
            ))}
          </select>
        </div>

        <ul>
          {filteredMembers.map(m => (
            <li key={m.id}>
              {m.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}