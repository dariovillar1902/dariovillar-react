import React, { useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppsComponent } from './AppsComponent';
import { PortfolioItemComponent } from './PortfolioItemComponent';
import proyectos from "../data/proyectos.json";
import { LanguageContext } from './languageContext';
import { StackFilterComponent } from './StackFilterComponent';
import { filterByStack } from '../data/stackFilters';

export const PortfolioComponent = () => {
    const { isSpanish } = useContext(LanguageContext);
    const [searchParams] = useSearchParams();
    const stack = searchParams.get('stack');
    // A shared project link must open even when the filter would hide its card.
    const shared = searchParams.get('obra');
    const visible = filterByStack(proyectos, stack);
    const hidden = proyectos.find((proyecto) => proyecto.imagenes.toLowerCase() === shared && !visible.includes(proyecto));

    return (
        <main id='main' className='page portfolio'>
            <header className='page__head'>
                <h1>Portfolio</h1>
                <p className='descripcion' id="descripcionPortfolio"> {isSpanish ? 'En esta página se encuentran algunos de mis proyectos más recientes, realizados tanto a título personal como para familia y amigos, y para terceros, así como el trabajo realizado durante mi pasantía en ExxonMobil y mi tiempo en Essen Aluminio. Al hacer click en cada proyecto se pueden observar múltiples capturas de pantalla acompañadas de una breve descripción, la fecha en la que fue realizado y su duración, funciones o controles adicionales, las tecnologías utilizadas, y posibles mejoras para el futuro. Hay posibilidad de visitar cada página, y de ver su código en el repositorio correspondiente de GitHub.' : 'Some of my most recent projects are on this page, created for personal use, and for friends, family and third parties, as well as the websites supported during my internship at ExxonMobil and my time at Essen Aluminio. By clicking on each project you can see multiple screenshots, plus a brief description, the date in which the project was completed and how long it took, additional features, the tools and technology I used, and possible improvements for the future. There is a chance to visit every site, and to watch its code on the corresponding GitHub repository.'} </p>
            </header>
            {/* The live apps carry no stack data: a filtered view goes straight to the works. */}
            {visible === proyectos && <AppsComponent />}
            <StackFilterComponent projects={proyectos} activeId={stack} />
            <ul className='obra-grid'>
                {(hidden ? [...visible, hidden] : visible).map((proyecto, index) => (
                    <li key={proyecto.id}>
                        <PortfolioItemComponent proyecto={proyecto} featured={index === 0} />
                    </li>
                ))}
            </ul>
        </main>
    )
}
