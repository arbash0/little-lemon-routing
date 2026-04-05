import react from 'react';
import { Link } from 'react-router-dom';
function Nav(){
return(
<nav style={{ background: '#495E57', padding: '15px'} }>
    <ul style={{ display: 'flex', listStyle: 'none', gap: '20px' }}>
<li><Link to="/"style={{ color: 'white', textDecoration: 'none' }}>homepage</Link></li>
<li><Link to="/About"style={{ color: 'white', textDecoration: 'none' }}>About</Link></li>
<li><Link to="/Booking"style={{ color: 'white', textDecoration: 'none' }}>Booking</Link></li>
<li><Link to="/Menu"style={{ color: 'white', textDecoration: 'none' }}>Menu</Link></li>



    </ul>
</nav>


);}
export default Nav;
