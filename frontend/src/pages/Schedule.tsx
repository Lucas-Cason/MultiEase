import { useState, useEffect } from 'react';
import { getMembers } from '../services/members';
import { getDepartaments } from '../services/departaments';
import './styles/Schedule.css';

interface Member {
  id: number;
  name: string;
  departament: string;
}

interface Departament {
  id: number;
  name: string;
}

export default function SchedulePage() {
  const [month, setMonth] = useState<string>("");
  const [departament, setDepartament] = useState<string>("");
  const [members, setMembers] = useState<Member[]>([]);
  const [departaments, setDepartaments] = useState<Departament[]>([]);
  const [sundays, setSundays] = useState<Date[]>([]);
  const [schedule, setSchedule] = useState<
    { date: Date; morning: string; night: string }[]
  >([]);

  useEffect(() => {
    // usando os services, igual no MembersPage
    getDepartaments()
      .then(setDepartaments)
      .catch(console.error);

    getMembers()
      .then(setMembers)
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!month) return;

    const year = new Date().getFullYear();
    const monthIndex = parseInt(month, 10);

    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);

    const sundaysArr: Date[] = [];
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      if (d.getDay() === 0) {
        sundaysArr.push(new Date(d));
      }
    }
    setSundays(sundaysArr);

    setSchedule(
      sundaysArr.map((s) => ({
        date: s,
        morning: "",
        night: "",
      }))
    );
  }, [month]);

  const handleChange = (
    date: Date,
    period: "morning" | "night",
    value: string
  ) => {
    setSchedule((prev) =>
      prev.map((item) =>
        item.date.getTime() === date.getTime()
          ? { ...item, [period]: value }
          : item
      )
    );
  };

  const filteredMembers = members.filter((m) => m.departament === departament);

  return (
    <div className="schedule-container">
      <h2 className="schedule-title">Escala</h2>

      <div className="filters">
        <label htmlFor="monthSelect">Mês: </label>
        <select
          id="monthSelect"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        >
          <option value="">Selecione um mês</option>
          {Array.from({ length: 12 }).map((_, i) => (
            <option key={i} value={i}>
              {new Date(0, i).toLocaleString("pt-BR", { month: "long" })}
            </option>
          ))}
        </select>

        <label htmlFor="departamentSelect">Departamento: </label>
        <select
          id="departamentSelect"
          value={departament}
          onChange={(e) => setDepartament(e.target.value)}
        >
          <option value="">Selecione um setor</option>
          {departaments.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {sundays.length > 0 && departament && (
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Dia</th>
              <th>Manhã</th>
              <th>Noite</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((s) => (
              <tr key={s.date.toISOString()}>
                <td className="schedule-date">
                  {s.date.toLocaleDateString("pt-BR")}
                </td>
                <td>
                  <select
                    aria-label={`Selecionar membro para manhã do dia ${s.date.toLocaleDateString("pt-BR")}`}
                    value={s.morning}
                    onChange={(e) => handleChange(s.date, "morning", e.target.value)}
                  >
                    <option value="">Selecione</option>
                    {filteredMembers.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <select
                    aria-label={`Selecionar membro para noite do dia ${s.date.toLocaleDateString("pt-BR")}`}
                    value={s.night}
                    onChange={(e) => handleChange(s.date, "night", e.target.value)}
                  >
                    <option value="">Selecione</option>
                    {filteredMembers.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}