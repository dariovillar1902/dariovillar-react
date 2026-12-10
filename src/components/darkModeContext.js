import { createContext, useEffect, useState } from "react";

export const DarkModeContext = createContext();

const readInitialDarkMode = () => {
    const stored = JSON.parse(localStorage.getItem('darkMode'));
    if (stored !== null) {
        return stored !== false;
    }
    return window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;
};

export const DarkModeProvider = (props) => {
    const [darkMode, setDarkMode] = useState(readInitialDarkMode);

    useEffect(() => {
        document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    }, [darkMode]);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        localStorage.setItem('darkMode', !darkMode);
    }

    return (
        <div>
            <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
                {props.children}
            </DarkModeContext.Provider>
        </div>
    )
}
