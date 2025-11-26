import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

const Productos = () => {
  const [mascotas, setMascotas] = useState([]);
  const [filtroEspecie, setFiltroEspecie] = useState('todos');

  useEffect(() => {
    const fetchMascotas = async () => {
      const querySnapshot = await getDocs(collection(db, 'mascotas'));
      const mascotasData = [];
      querySnapshot.forEach((doc) => {
        mascotasData.push({ id: doc.id, ...doc.data() });
      });
      setMascotas(mascotasData);
    };

    fetchMascotas();
  }, []);

  const mascotasFiltradas = filtroEspecie === 'todos' 
    ? mascotas 
    : mascotas.filter(mascota => mascota.especie === filtroEspecie);

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Nuestras Mascotas</h1>
      
      <div style={filtroStyle}>
        <label>Filtrar por especie:</label>
        <select 
          value={filtroEspecie} 
          onChange={(e) => setFiltroEspecie(e.target.value)}
          style={selectStyle}
        >
          <option value="todos">Todos</option>
          <option value="perro">Perros</option>
          <option value="gato">Gatos</option>
          <option value="loro">Loros</option>
        </select>
      </div>

      <div style={gridStyle}>
        {mascotasFiltradas.map(mascota => (
          <div key={mascota.id} style={cardStyle}>
            <img src={mascota.imagen} alt={mascota.nombre} style={imageStyle} />
            <div style={cardContent}>
              <h3 style={nameStyle}>{mascota.nombre}</h3>
              <span style={especieStyle(mascota.especie)}>
                {mascota.especie}
              </span>
              <p style={descStyle}>{mascota.descripcion}</p>
              <p style={priceStyle}>${mascota.precio}</p>
            </div>
          </div>
        ))}
      </div>

      {mascotasFiltradas.length === 0 && (
        <p style={emptyStyle}>No hay mascotas disponibles</p>
      )}
    </div>
  );
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '2rem'
};

const titleStyle = {
  textAlign: 'center',
  color: '#2E7D32',
  marginBottom: '2rem'
};

const filtroStyle = {
  marginBottom: '2rem',
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const selectStyle = {
  padding: '0.5rem',
  border: '1px solid #ddd',
  borderRadius: '4px'
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '2rem'
};

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  overflow: 'hidden'
};

const imageStyle = {
  width: '100%',
  height: '200px',
  objectFit: 'cover'
};

const cardContent = {
  padding: '1.5rem'
};

const nameStyle = {
  margin: '0 0 0.5rem 0',
  fontSize: '1.25rem'
};

const especieStyle = (especie) => ({
  display: 'inline-block',
  padding: '0.25rem 0.75rem',
  backgroundColor: 
    especie === 'perro' ? '#FF9800' : 
    especie === 'gato' ? '#9C27B0' : '#4CAF50',
  color: 'white',
  borderRadius: '20px',
  fontSize: '0.875rem',
  marginBottom: '1rem'
});

const descStyle = {
  color: '#666',
  marginBottom: '1rem'
};

const priceStyle = {
  fontSize: '1.25rem',
  fontWeight: 'bold',
  color: '#2E7D32',
  margin: 0
};

const emptyStyle = {
  textAlign: 'center',
  color: '#666',
  fontSize: '1.125rem'
};

export default Productos;