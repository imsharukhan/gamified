import { createContext, useContext, useState } from "react";

const initialUser = {
  name: "Sharu Khan",
  college: "DSU University",
  department: "CSE",
  year: "3rd Year",
  coins: 1,
  streak: 0,
  badges: [],
  rank: 77,
  totalStudents: 148,
  problemSolved: false
};

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(initialUser);

  const addCoins = (amount) => {
    setUser((prev) => ({ ...prev, coins: prev.coins + amount }));
  };

  const incrementStreak = () => {
    setUser((prev) => {
      const newStreak = prev.streak + 1;
      let extraCoins = 0;
      if (newStreak === 50) extraCoins = 100;
      if (newStreak === 100) extraCoins = 200;
      
      return {
        ...prev,
        streak: newStreak,
        coins: prev.coins + extraCoins
      };
    });
  };

  const addBadge = (name) => {
    setUser((prev) => ({ ...prev, badges: [...prev.badges, name] }));
  };

  const setSolved = () => {
    setUser((prev) => ({ ...prev, problemSolved: true }));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        addCoins,
        incrementStreak,
        addBadge,
        setSolved
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};
