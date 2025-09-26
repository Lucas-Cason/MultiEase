import './Header.css';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'

export default function Header() {
   return (
      <header className='app-header'>
         <nav>
            <ul>
               <li><img src={logo} alt="Logo" className='logo-header' /></li>
               <li><Link to="/tutorial">Tutorial</Link></li>
               <li><Link to="/membros">Membros</Link></li>
               <li><Link to="/escala">Escala</Link></li>
               <li><Link to="/tarefas">Tarefas</Link></li>
            </ul>
         </nav>
      </header>
   )
}