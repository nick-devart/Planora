import React, { useState } from 'react';
import Login from './components/Login';
import EventSetup from './components/EventSetup';

export default function App() {
  const [user, setUser] = useState(null);

  return user
    ? <EventSetup user={user} onLogout={() => setUser(null)} />
    : <Login onLogin={setUser} />;
}
