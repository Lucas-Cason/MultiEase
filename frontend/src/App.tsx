import './App.css'
import Header from './components/Header'
import MembersPage from './pages/Members';
import SchedulePage from './pages/Schedule';
import TutorialPage from './pages/Tutorial';
import ToDoListPage from './pages/ToDoList';
import Fotografia from './pages/tutorials/Fotografia';
import Transmissao from './pages/tutorials/Transmissao';
import Som from './pages/tutorials/Som';
import Projecao from './pages/tutorials/Projecao';
import TDLProjecao from './pages/ToDoList/Projecao';
import TDLSom from './pages/ToDoList/Som';
import TDLTransmissao from './pages/ToDoList/Transmissao';
import TDLFotografia from './pages/ToDoList/Fotografia';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/membros" element={<MembersPage />} />
          <Route path="/escala" element={<SchedulePage />} />
          <Route path="/tutorial" element={<TutorialPage />}>
            <Route path='projecao' element={<Projecao />} />
            <Route path='som' element={<Som />} />
            <Route path='transmissao' element={<Transmissao />} />
            <Route path='fotografia' element={<Fotografia />} />
          </Route>
          <Route path="/tarefas" element={<ToDoListPage />}>
            <Route path='projecao' element={<TDLProjecao />} />
            <Route path='som' element={<TDLSom />} />
            <Route path='transmissao' element={<TDLTransmissao />} />
            <Route path='fotografia' element={<TDLFotografia />} />
          </Route>
        </Routes>
      </main>
    </Router>
  )
}

export default App