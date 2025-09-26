import './TutorialMenu.css';
import { Link } from 'react-router-dom';

export default function TutorialMenu() {
   return (
      <div className="tutorial-menu">
         <ul>
            <li><Link to="/tutorial/projecao">Projeção</Link></li>
            <li><Link to="/tutorial/som">Som</Link></li>
            <li><Link to="/tutorial/transmissao">Transmissão</Link></li>
            <li><Link to="/tutorial/fotografia">Fotografia</Link></li>
         </ul>
      </div>
   )
}