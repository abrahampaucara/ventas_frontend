import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SupervisoresList from '../components/SupervisoresList';
import SupervisorForm from '../components/SupervisorForm';
import VendedoresList from '../components/VendedoresList';
import VendedorForm from '../components/VendedorForm';

export default function Home() {
  const [token, setToken] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleLogin = (accessToken) => {
    setToken(accessToken);
  };

  const handleRefresh = () => {
    setRefresh(r => !r);
  };

  return (
    <div style={{maxWidth:600, margin:'auto', padding:20}}>
      <LoginForm onLogin={handleLogin} />
      <hr />
      <SupervisorForm token={token} onCreated={handleRefresh} />
      <SupervisoresList token={token} key={refresh} />
      <hr />
      <VendedorForm token={token} onCreated={handleRefresh} />
      <VendedoresList token={token} key={refresh+1} />
    </div>
  );
}
