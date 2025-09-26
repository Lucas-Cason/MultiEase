import TutorialMenu from '../components/TutorialMenu';
import { Outlet } from 'react-router-dom';

export default function TutorialPage() {
  return (
    <div className="tutorial-container">
      <TutorialMenu />

      <div className="tutorial-content">
        <Outlet />
      </div>
    </div>
  );
}