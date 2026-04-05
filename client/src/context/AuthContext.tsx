import { createContext, useContext, useState } from 'react';

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>(null);

 const login = (data: any) => {
  localStorage.setItem('accessToken', data.accessToken);
  localStorage.setItem('user', JSON.stringify(data.user));
  setUser(data.user);
};

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const isAdmin = user?.role === 'ADMIN';
const isAnalyst = user?.role === 'ANALYST';
const isViewer = user?.role === 'VIEWER';

return (
  <AuthContext.Provider value={{
    user,
    login,
    logout,
    isAdmin,
    isAnalyst,
    isViewer
  }}>
    {children}
  </AuthContext.Provider>
);
};

// ✅ THIS LINE IS CRITICAL (YOU WERE MISSING THIS)
export const useAuth = () => useContext(AuthContext);