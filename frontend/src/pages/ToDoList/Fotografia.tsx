import '../styles/ToDoList.css';

export default function TDLToFografia() {
  return (
    <div className="todolist-page">
      <h2>Lista de Tarefas - Fotografia</h2>

      <div className="todolist-section">
        <h3>Pré-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" /> Separar os equipamentos da câmera
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Letra 1" /> Tirar foto do louvor
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Letra 2" /> Tirar foto da ministração
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Letra 3" /> Tirar foto do ministério kids
            </label>
          </li>
        </ul>
      </div>

      <div className="todolist-section">
        <h3>Pós-Culto</h3>
        <ul>
          <li>
            <label>
              <input type="checkbox" title="Desligar computador" /> Guardar os equipamentos da câmera
            </label>
          </li>
          <li>
            <label>
              <input type="checkbox" title="Desligar projetor" /> Postar as fotos do culto
            </label>
          </li>
        </ul>
      </div>
    </div>
  );
}