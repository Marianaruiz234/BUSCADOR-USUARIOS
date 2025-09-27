import { useEffect, useState, useCallback } from 'react';
import Card from './components/Card';
import SearchInput from './components/Searchinput';
import axios from 'axios';
import './index.css';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [filtrados, setFiltrados] = useState([]);
  const [error, setError] = useState(null);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const abrirModal = (usuario) => {
    setUsuarioSeleccionado(usuario);
    setMostrarModal(true);
  };

  const cerrarModal = () => {
    setUsuarioSeleccionado(null);
    setMostrarModal(false);
  };

  const obtenerUsuarios = async () => {
    try {
      const res = await axios.get('http://localhost:8000/usuarios');
      setUsuarios(res.data);
      setFiltrados(res.data);
    } catch (err) {
      setError('Error al cargar usuarios');
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const filtrarUsuarios = useCallback(
    (query) => {
      setLoading(true);
      setTimeout(() => {
        if (query.trim() === '') {
          setFiltrados(usuarios);
        } else {
          const q = query.trim().toLowerCase();
          const resultados = usuarios.filter((u) =>
            [u.nombre, u.apellidos, u.perfil, u.intereses, u.correo].some(
              (campo) => String(campo).toLowerCase().includes(q)
            )
          );
          setFiltrados(resultados);
        }
        setLoading(false);
      }, 500);
    },
    [usuarios]
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-4">
        BUSCADOR DE USUARIOS
      </h1>
      <SearchInput onSearch={filtrarUsuarios} />

      {loading && (
        <div className="flex justify-center items-center mt-4">
          <div className="w-8 h-8 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
          <span className="ml-2 text-gray-600">Cargando...</span>
        </div>
      )}

      {!loading && filtrados.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No se encontraron usuarios con ese criterio de búsqueda.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 p-4">
        {filtrados.map((usuario) => (
          <Card
            key={usuario.id}
            usuario={usuario}
            onClick={() => abrirModal(usuario)}
          />
        ))}
      </div>

      {mostrarModal && usuarioSeleccionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center ">
          <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
              onClick={cerrarModal}
            >
              &times;
            </button>
            <img
              src={usuarioSeleccionado.foto}
              alt={`${usuarioSeleccionado.nombre} ${usuarioSeleccionado.apellidos}`}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-center text-xl font-bold">
              {usuarioSeleccionado.nombre} {usuarioSeleccionado.apellidos}
            </h3>
            <p className="text-center text-sm text-gray-600">
              {usuarioSeleccionado.perfil}
            </p>
            <p className="text-center text-sm text-gray-600">
              {usuarioSeleccionado.intereses}
            </p>
            <p className="text-center text-sm text-blue-600">
              {usuarioSeleccionado.correo}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
