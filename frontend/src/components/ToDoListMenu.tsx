import './ToDoListMenu.css';
import { Link } from 'react-router-dom';

export default function ToDoListMenu() {
   return (
      <div className="todolist-menu">
         <ul>
            <li><Link to="/tarefas/projecao">Projeção</Link></li>
            <li><Link to="/tarefas/som">Som</Link></li>
            <li><Link to="/tarefas/transmissao">Transmissão</Link></li>
            <li><Link to="/tarefas/fotografia">Fotografia</Link></li>
         </ul>
      </div>
   )
}