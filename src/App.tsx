import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import  ProjectDetails  from './pages/ProjectDetails/ProjectDetails'
import Home from './pages/Home/Home';
import Hire from './pages/Hire/Hire';
import './i18n'; // Importa o arquivo de configuração do i18next

export function App() {
  return (
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contratar" element={<Hire />} />
        <Route path="/hire" element={<Hire />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
      </Routes>
    </BrowserRouter>

  )
}
