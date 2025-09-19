import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard/SweetsList';
import AuthProvider from './contexts/AuthContext';
import AboutUs from './components/Pages/AboutUs';
import Menu from './components/Pages/Menu';
import Specialties from './components/Pages/Specialties';
import Contact from './components/Pages/Contact';


function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/menu" element={<Menu/>} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
