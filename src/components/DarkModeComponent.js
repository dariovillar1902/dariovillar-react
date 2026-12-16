import React, { useContext } from 'react';
import { DarkModeContext } from './darkModeContext';
import { LanguageContext } from './languageContext';

export const DarkModeComponent = () => {
    const { darkMode, toggleDarkMode } = useContext(DarkModeContext);
    const { isSpanish } = useContext(LanguageContext);

    return (
        <button type='button' className='bar-control' aria-pressed={darkMode} onClick={toggleDarkMode}>
            <i className={'fas ' + (darkMode ? 'fa-moon' : 'fa-sun')} aria-hidden='true'></i>
            <span>{isSpanish ? 'Modo oscuro' : 'Dark mode'}</span>
        </button>
    )
}
