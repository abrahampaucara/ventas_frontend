import { useEffect, useState } from 'react';
import { getVendedores } from '../services/api';

export default function VendedoresList({ token }) {
  const [vendedores, setVendedores] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) return;
    getVendedores(token)
      .then(setVendedores)
      .catch(() => setError('Error al cargar vendedores'));
  }, [token]);

  if (!token) return <p>Inicia sesión para ver vendedores.</p>;
  if (error) return <p style={{color:'red'}}>{error}</p>;

  return (
    <div>
      <h2>Vendedores</h2>
      <ul>
        {vendedores.map((vend, i) => (
          <li key={i}>{vend.nombre} - {vend.email}</li>
        ))}
      </ul>
    </div>
  );
}
