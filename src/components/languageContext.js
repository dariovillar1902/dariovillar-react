import { createContext, useEffect, useState } from "react";

export const LanguageContext = createContext();

const readInitialIsSpanish = () => JSON.parse(localStorage.getItem('isSpanish')) !== false;

export const LanguageProvider = (props) => {
    const [isSpanish, setIsSpanish] = useState(readInitialIsSpanish);

    useEffect(() => {
        document.documentElement.lang = isSpanish ? 'es' : 'en';
    }, [isSpanish]);

    const toggleLanguage = () => {
        setIsSpanish(!isSpanish);
        localStorage.setItem('isSpanish', !isSpanish);
    }

    return (
        <div>
            <LanguageContext.Provider value={{ isSpanish, toggleLanguage }}>
                {props.children}
            </LanguageContext.Provider>
        </div>
    )
}
