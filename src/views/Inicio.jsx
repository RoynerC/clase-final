const Inicio = () => {
  return (
    <div style={containerStyle}>
      <section style={heroStyle}>
        <h1 style={heroTitle}>Bienvenido a Agroveterinaria la Fé</h1>
        <p style={heroText}>Tu tienda de confianza para mascotas felices</p>
      </section>
      
      <section style={featuresStyle}>
        <div style={featureCard}>
          <h3>🐶 Perros</h3>
          <p>Encuentra tu compañero canino ideal</p>
        </div>
        <div style={featureCard}>
          <h3>🐱 Gatos</h3>
          <p>Elegantes y juguetones felinos</p>
        </div>
        <div style={featureCard}>
          <h3>🦜 Loros</h3>
          <p>Aves coloridas y parlantes</p>
        </div>
      </section>
    </div>
  );
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '2rem'
};

const heroStyle = {
  textAlign: 'center',
  padding: '4rem 0',
  backgroundColor: '#f5f5f5',
  borderRadius: '8px',
  marginBottom: '3rem'
};

const heroTitle = {
  fontSize: '2.5rem',
  color: '#2E7D32',
  marginBottom: '1rem'
};

const heroText = {
  fontSize: '1.2rem',
  color: '#666'
};

const featuresStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '2rem'
};

const featureCard = {
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  textAlign: 'center'
};

export default Inicio;