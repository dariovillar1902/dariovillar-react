import React, { useContext } from 'react';
import apps from '../data/apps.json';
import { LanguageContext } from './languageContext';

export const AppsComponent = () => {
    const { isSpanish } = useContext(LanguageContext);

    return (
        <section className='apps' aria-labelledby='apps-title'>
            <h2 id='apps-title'>{isSpanish ? 'Proyectos' : 'Projects'}</h2>
            <ul className='apps__list'>
                {apps.map(({ nombre, esp, eng, link }) => (
                    <li key={link}>
                        <a href={link}>{nombre}</a>
                        <span>{isSpanish ? esp : eng}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
};
