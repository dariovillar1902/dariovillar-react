import React, { useContext } from 'react';
import { LanguageContext } from './languageContext';

export const LanguageComponent = () => {
    const { isSpanish, toggleLanguage } = useContext(LanguageContext);

    return (
        <button type='button' className='bar-control bar-control--lang' onClick={toggleLanguage}
            aria-label={isSpanish ? 'Switch to English' : 'Cambiar a español'}>
            <span className={isSpanish ? 'is-on' : ''} lang='es'>ES</span>
            <span className={isSpanish ? '' : 'is-on'} lang='en'>EN</span>
        </button>
    )
}
