import React, { useContext } from 'react';
import sobreMi from "../data/sobreMi.json";
import { LanguageContext } from './languageContext';
import { SobreMiItemComponent } from './SobreMiItemComponent';

export const SobreMiComponent = () => {
    const { isSpanish } = useContext(LanguageContext);

    return (
        <main id='main' className='page about'>
            <header className='page__head'>
                    <h1 id='tituloSobreMi'>{isSpanish ? 'Sobre mí' : 'About me'}</h1>
                    <p className='descripcion' id='descripcionSobreMi'> {isSpanish ? 'Soy Darío Villar, vivo en Buenos Aires, Argentina. Soy Ingeniero Civil egresado de la UTN FRBA, con un promedio final de 7.51/10. Actualmente soy Líder Técnico (Lead Software Engineer), con experiencia liderando equipos globales en empresas como Chevron, Essen Aluminio y ExxonMobil. Mis objetivos son continuar creciendo como líder técnico en el desarrollo web full-stack, expandiendo mis habilidades y aportando valor en proyectos de alto impacto. En el futuro, me gustaría combinar mi experiencia en desarrollo con el ámbito de la Ingeniería Civil y la industria de la construcción.' : 'I am Dario Villar, I live in Buenos Aires, Argentina. I am a Civil Engineering graduate from the National Technological University in Buenos Aires, with a final GPA of 7.51/10. I am currently a Technical Lead (Lead Software Engineer), with experience leading global teams at companies such as Chevron, Essen Aluminio, and ExxonMobil. My goals are to continue growing as a technical leader in full-stack web development, expanding my skills and adding value in high-impact projects. In the future, I would like to combine my development experience with the field of Civil Engineering and the construction industry.'} </p>
            </header>
            {sobreMi.map((item) => <SobreMiItemComponent key={item.id} item={item} />)}
        </main>

    )
}
