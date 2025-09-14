import { useState } from 'react';
import { createVendedor } from '../services/api';

export default function VendedorForm({ token, onCreated }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [supervisorId, setSupervisorId] = useState('');
  const [telefono, setTelefono] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createVendedor({ nombre, email, supervisor_id: parseInt(supervisorId), telefono }, token);
      setNombre('');
      setEmail('');
      setSupervisorId('');
      setTelefono('');
      if (onCreated) onCreated();
    } catch (err) {
      setError('Error al crear vendedor');
    }
    setLoading(false);
  };

  if (!token) return <p>Inicia sesión para crear vendedores.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear Vendedor</h2>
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
      <input
        type="number"
        placeholder="Supervisor ID"
        value={supervisorId}
        onChange={e => setSupervisorId(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Teléfono (opcional)"
        value={telefono}
        onChange={e => setTelefono(e.target.value)}
      />
      <button type="submit" disabled={loading}>Crear</button>
      {error && <p style={{color:'red'}}>{error}</p>}
    </form>
  );
}
