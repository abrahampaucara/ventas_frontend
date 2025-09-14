import { useEffect, useState } from 'react';
import { getSupervisores } from '../services/api';

export default function SupervisoresList({ token }) {
  const [supervisores, setSupervisores] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) return;
    getSupervisores(token)
      .then(setSupervisores)
      .catch(() => setError('Error al cargar supervisores'));
  }, [token]);

  if (!token) return <p>Inicia sesión para ver supervisores.</p>;
  if (error) return <p style={{color:'red'}}>{error}</p>;

  return (
    <div>
      <h2>Supervisores</h2>
      <ul>
        {supervisores.map((sup, i) => (
          <li key={i}>{sup.nombre} - {sup.email}</li>
        ))}
      </ul>
    </div>
  );
}
