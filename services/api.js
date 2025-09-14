// Cliente para consumir la API especificada en openapi.json

export async function login(username, password) {
  const res = await fetch('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ username, password, grant_type: 'password' }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}

export async function getSupervisores(token) {
  const res = await fetch('/supervisores/', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Error al listar supervisores');
  return res.json();
}

export async function createSupervisor(nombre, email, token) {
  const params = new URLSearchParams({ nombre, email });
  const res = await fetch(`/supervisores/?${params}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Error al crear supervisor');
  return res.json();
}

export async function getVendedores(token) {
  const res = await fetch('/vendedores/vendedores/', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Error al listar vendedores');
  return res.json();
}

export async function createVendedor(data, token) {
  const res = await fetch('/vendedores/vendedores/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear vendedor');
  return res.json();
}
