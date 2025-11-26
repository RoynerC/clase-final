import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>🐾 Agroveterinaria la Fé</h1>
        <nav style={navStyle}>
          <Link to="/" style={linkStyle}>Inicio</Link>
          <Link to="/productos" style={linkStyle}>Mascotas</Link>
          <Link to="/agregar-producto" style={linkStyle}>Agregar Mascota</Link>
        </nav>
      </div>
    </header>
  );
};

const headerStyle = {
  backgroundColor: '#2E7D32',
  color: 'white',
  padding: '1rem 0',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0 2rem'
};

const titleStyle = {
  margin: 0,
  fontSize: '1.5rem'
};

const navStyle = {
  display: 'flex',
  gap: '2rem'
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontWeight: 'bold',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  transition: 'background-color 0.3s'
};

export default Header;