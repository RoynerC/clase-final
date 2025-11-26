import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Inicio from "./views/Inicio";
import Productos from "./views/Productos";
import AgregarProducto from "./views/AgregarProducto";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/agregar-producto" element={<AgregarProducto />} />
      </Routes>
    </Router>
  );
}

export default App;