import '../styles/ToDoList.css';

export default function TDLTransmissao() {
  return (
    <div className="todolist-page">
      <h2>Lista de Tarefas - Transmissão</h2>

      <div className="todolist-section">
        <h3>Pré-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" /> Ligar computador
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" /> Abrir o OBS
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Separar as músicas do louvor" /> Abrir o canal do youtube
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Verificar a formatação das letras" /> Abrir o facebook
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Colocar vídeos/imagens (se necessário)" /> Programar as lives
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Letra 1" /> Iniciar as duas lives
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Pós-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Desligar computador" /> Fechar as duas lives
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Desligar projetor" /> Desligar o computador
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