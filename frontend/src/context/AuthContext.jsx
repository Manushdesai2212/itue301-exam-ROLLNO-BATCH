import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const emptyAuth = { customer: null, token: null, role: null };

export function AuthProvider({ children }) {
  // read saved login so a page refresh does not log the user out
  const [auth, setAuth] = useState(
    () => JSON.parse(localStorage.getItem('auth')) || emptyAuth
  );

  function login(customer, token, role) {
    const data = { customer, token, role };
    localStorage.setItem('auth', JSON.stringify(data));
    setAuth(data);
  }

  function logout() {
    localStorage.removeItem('auth');
    setAuth(emptyAuth);
  }

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
