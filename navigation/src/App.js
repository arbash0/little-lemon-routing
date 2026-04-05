import logo from './logo.svg';
import './App.css';
import { Routes,Route,Link } from 'react-router-dom';
import Nav from './components/Nav';
import About from './pages/About';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Menu from './pages/Menu';
function App() {
  return (
    <div>
      <nav style={{ background: '#495E57', padding: '15px', display: 'flex', gap: '20px' }}>
      <Link to="/"style={{ color: 'white', textDecoration: 'none' }}>homepage</Link>
<Link to="/About"style={{ color: 'white', textDecoration: 'none' }}>About</Link>
<Link to="/Booking"style={{ color: 'white', textDecoration: 'none' }}>Booking</Link>
<Link to="/Menu"style={{ color: 'white', textDecoration: 'none' }}>Menu</Link>
      </nav>
      <main style={{ padding: '40px', textAlign: 'center' }}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Booking" element={<Booking/>}/>
        <Route path="/Menu" element={<Menu/>}/>     
      </Routes>
      </main>
    </div>

);
}

export default App;
