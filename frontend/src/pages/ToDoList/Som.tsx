import '../styles/ToDoList.css';

export default function TDLSom() {
  return (
    <div className="todolist-page">
      <h2>Lista de Tarefas - Som</h2>

      <div className="todolist-section">
        <h3>Pré-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" /> Ligar disjuntores do palco
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" /> Ligar retorno
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Separar as músicas do louvor" /> Ligar a mesa de som
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Verificar a formatação das letras" /> Ajustar os volumes e retornos
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Colocar vídeos/imagens (se necessário)" /> Separar 3 microfones sem fio para o palco
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Letra 1" /> Cuidar do som
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Pós-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Desligar computador" /> Desligar disjuntores do palco
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Desligar projetor" /> Desligar retorno
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Desligar projetor" /> Desligar a mesa de som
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