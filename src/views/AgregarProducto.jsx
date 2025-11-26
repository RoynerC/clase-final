import { useState } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';

const AgregarProducto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    especie: 'perro',
    precio: '',
    descripcion: '',
    imagen: ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imagen: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'mascotas'), {
        ...formData,
        precio: parseFloat(formData.precio),
        fecha: new Date()
      });
      alert('Mascota agregada exitosamente!');
      setFormData({
        nombre: '',
        especie: 'perro',
        precio: '',
        descripcion: '',
        imagen: ''
      });
    } catch (error) {
      console.error('Error al agregar mascota:', error);
      alert('Error al agregar mascota');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Agregar Nueva Mascota</h1>
      
      <form onSubmit={handleSubmit} style={formStyle}>
        <div style={inputGroup}>
          <label>Nombre de la mascota:</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div style={inputGroup}>
          <label>Especie:</label>
          <select 
            name="especie" 
            value={formData.especie} 
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
            <option value="loro">Loro</option>
          </select>
        </div>

        <div style={inputGroup}>
          <label>Precio ($):</label>
          <input
            type="number"
            name="precio"
            value={formData.precio}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div style={inputGroup}>
          <label>Descripción:</label>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            required
            style={{...inputStyle, minHeight: '100px'}}
          />
        </div>

        <div style={inputGroup}>
          <label>Imagen:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            required
            style={inputStyle}
          />
          {formData.imagen && (
            <img 
              src={formData.imagen} 
              alt="Vista previa" 
              style={previewStyle}
            />
          )}
        </div>

        <button type="submit" style={buttonStyle}>
          Agregar Mascota
        </button>
      </form>
    </div>
  );
};

const containerStyle = {
  maxWidth: '600px',
  margin: '0 auto',
  padding: '2rem'
};

const titleStyle = {
  textAlign: 'center',
  color: '#2E7D32',
  marginBottom: '2rem'
};

const formStyle = {
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
};

const inputGroup = {
  marginBottom: '1.5rem'
};

const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  border: '1px solid #ddd',
  borderRadius: '4px',
  fontSize: '1rem',
  marginTop: '0.5rem'
};

const previewStyle = {
  maxWidth: '200px',
  maxHeight: '200px',
  marginTop: '1rem',
  borderRadius: '4px'
};

const buttonStyle = {
  backgroundColor: '#2E7D32',
  color: 'white',
  padding: '0.75rem 2rem',
  border: 'none',
  borderRadius: '4px',
  fontSize: '1rem',
  cursor: 'pointer',
  width: '100%'
};

export default AgregarProducto;