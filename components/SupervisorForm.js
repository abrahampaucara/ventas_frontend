import { useState } from 'react';
import { createSupervisor } from '../services/api';

export default function SupervisorForm({ token, onCreated }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createSupervisor(nombre, email, token);
      setNombre('');
      setEmail('');
      if (onCreated) onCreated();
    } catch (err) {
      setError('Error al crear supervisor');
    }
    setLoading(false);
  };

  if (!token) return <p>Inicia sesión para crear supervisores.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear Supervisor</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <button type="submit" disabled={loading}>Crear</button>
      {error && <p style={{color:'red'}}>{error}</p>}
    </form>
  );
}
