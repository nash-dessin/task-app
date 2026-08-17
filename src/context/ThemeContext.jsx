import {createContext, useContext, useState, useEffect} from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({children}) => {
    const [theme, setTheme ] = useState(() => {
        return localStorage.getItem('app-theme') || 'light';
    });

useEffect(() => {
    localStorage.getItem('app-theme', theme)
    const root = document.documentElement;
    if(theme === 'dark') {
        root.classList.add('dark');

    }else {
        root.classList.remove('dark');
    }
    // add a dependency function
}, [theme]);
    const toggleTheme = () => {
    setTheme ((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
};

return (
    <ThemeContext.Provider value={{theme, toggleTheme}} >
        {children}
    </ThemeContext.Provider>
)
}
export const useTheme = () => useContext(ThemeContext);
