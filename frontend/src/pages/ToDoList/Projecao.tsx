import '../styles/ToDoList.css';

export default function TDLProjecao() {
  return (
    <div className="todolist-page">
      <h2>Lista de Tarefas - Projeção</h2>

      <div className="todolist-section">
        <h3>Pré-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" /> Ligar projetor
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" /> Ligar computador
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Separar as músicas do louvor" /> Separar as músicas do louvor
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Verificar a formatação das letras" /> Verificar a formatação das letras
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Colocar vídeos/imagens (se necessário)" /> Colocar vídeos/imagens (se necessário)
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Letra 1" /> Letra 1
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Letra 2" /> Letra 2
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Letra 3" /> Letra 3
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Letra 4" /> Letra 4
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Versículos" /> Versículos
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Pós-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Desligar computador" /> Desligar computador
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Desligar projetor" /> Desligar projetor
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Cobrir a mesa" /> Cobrir a mesa
            </label>
          </li>
        </ul>
      </div>
    </div>
  );
}