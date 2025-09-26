import ToDoListMenu from '../components/ToDoListMenu';
import { Outlet } from 'react-router-dom';

export default function ToDoListPage() {
  return (
    <div className="todolist-container">
      <ToDoListMenu />

      <div className="todolist-content">
        <Outlet />
      </div>
    </div>
  );
}