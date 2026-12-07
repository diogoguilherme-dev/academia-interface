import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext({});

export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({});

  const putUserData = (userInfo) => {
    setUserInfo(userInfo);

    localStorage.setItem('academia:userData', JSON.stringify(userInfo));
  };

  const logout = () => {
    setUserInfo({});
    localStorage.removeItem('academia:userData');
  };

  useEffect(() => {
    const userInfoLocalStorage = localStorage.getItem('academia:userData');

    if (userInfoLocalStorage && userInfoLocalStorage !== undefined) {
      try {
        setUserInfo(JSON.parse(userInfoLocalStorage));
      } catch (error) {
        console.error('Erro ao ler dados do usuário do localStorage:', error);
        localStorage.removeItem('academia:userData');
        console.log('Local Storage apagado.');
      }
    }
  }, []);

  return (
    <UserContext.Provider value={{ userInfo, putUserData, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser must a be valid context');
  }

  return context;
};
