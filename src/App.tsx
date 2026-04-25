import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PetProvider } from './context/PetContext';
import { TopNav } from './components/TopNav';
import { Sidebar } from './components/Sidebar';
import { ChatButton } from './components/ChatButton';
import { ChatPanel } from './components/ChatPanel/ChatPanel';
import { XPToast } from './components/XPToast';
import { PersonalPage } from './pages/PersonalPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { AssignmentPage } from './pages/AssignmentPage';
import { ChatRAGPage } from './pages/Alumno/ChatRAGPage';
import { MaterialsPage } from './pages/Alumno/MaterialsPage';
import { UploadMaterialPage } from './pages/Profesor/UploadMaterialPage';
import { DashboardPage } from './pages/Profesor/DashboardPage';
import { useState } from 'react';
import type { Role } from './components/TopNav';
import './styles/globals.css';

function App() {
  const [role, setRole] = useState<Role>('alumno');

  return (
    <PetProvider>
      <BrowserRouter>
        <div className="campus-wrap">
          <TopNav role={role} onRoleChange={setRole} />
          <div className="main-layout">
            <Sidebar role={role} />
            <main className="content-area">
              <Routes>
                <Route path="/" element={<PersonalPage />} />
                <Route path="/personal" element={<PersonalPage />} />
                <Route path="/activities" element={<ActivitiesPage />} />
                <Route path="/assignment/:id" element={<AssignmentPage />} />
                <Route path="/alumno/materiales" element={<MaterialsPage />} />
                <Route path="/alumno/chat" element={<ChatRAGPage />} />
                <Route path="/alumno/chat-rag" element={<ChatRAGPage />} />
                <Route path="/alumno/progreso" element={<PersonalPage />} />
                <Route path="/profesor/dashboard" element={<DashboardPage />} />
                <Route path="/profesor/subir" element={<PersonalPage />} />
                <Route path="/profesor/gestionar" element={<PersonalPage />} />
                <Route path="/profesor/materiales" element={<UploadMaterialPage />} />
              </Routes>
            </main>
          </div>
          <ChatButton />
          <ChatPanel />
          <XPToast />
        </div>
      </BrowserRouter>
    </PetProvider>
  );
}

export default App;
