import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import fotoPerfil from '../assets/foto.png';
import proyectos from '../data/proyectos.json';
import { LanguageContext } from './languageContext';

const RECENT_PROJECT_COUNT = 3;

export const HomeComponent = () => {
    const { isSpanish } = useContext(LanguageContext);
    const recentProjects = proyectos.slice(0, RECENT_PROJECT_COUNT);

    const fields = [
        {
            label: isSpanish ? 'Obras en curso' : 'Current works',
            value: isSpanish
                ? 'Chevron — Lead Software Engineer · ONC — Analista Programador'
                : 'Chevron — Lead Software Engineer · ONC — Software Analyst Developer',
        },
        { label: 'Stack', value: 'C#/.NET · Angular · React · TypeScript · Azure' },
        { label: isSpanish ? 'Ubicación' : 'Location', value: 'Buenos Aires, Argentina' },
    ];

    return (
        <main id='main' className='home'>
            <section className='home__site' aria-labelledby='home-name'>
                <div className='cartel cartel--hero'>
                    <div className='cartel__body'>
                        <h1 id='home-name' className='cartel__name' translate='no'>Darío Villar</h1>
                        <p className='cartel__roles'>
                            <span>{isSpanish ? 'Ingeniero Civil (UTN FRBA)' : 'Civil Engineer (UTN FRBA)'}</span>
                            <span>Lead Software Engineer</span>
                        </p>
                        <dl className='cartel__fields'>
                            {fields.map(({ label, value }) => (
                                <div className='cartel__row' key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <figure className='cartel__render'>
                        <img src={fotoPerfil} alt={isSpanish ? 'Retrato de Darío Villar' : 'Portrait of Darío Villar'} width='442' height='442' fetchpriority='high' />
                    </figure>
                    <nav className='cartel__foot' aria-label={isSpanish ? 'Accesos' : 'Shortcuts'}>
                        <Link className='btn-obra' to='/portfolio'>{isSpanish ? 'Ver portfolio' : 'See portfolio'}</Link>
                        <Link className='btn-obra btn-obra--plate' to='/cv'>CV</Link>
                        <Link className='btn-obra btn-obra--plate' to='/contacto'>{isSpanish ? 'Contacto' : 'Contact'}</Link>
                        <span className='cartel__social'>
                            <a href='https://www.linkedin.com/in/dario-villar'><i className='fab fa-linkedin' aria-hidden='true'></i><span className='sr-only'>LinkedIn</span></a>
                            <a href='https://github.com/dariovillar1902'><i className='fab fa-github' aria-hidden='true'></i><span className='sr-only'>GitHub</span></a>
                        </span>
                    </nav>
                </div>
                <div className='cartel__posts' aria-hidden='true'><span></span><span></span></div>
            </section>

            <section className='home__recent' aria-labelledby='recent-title'>
                <div className='home__recent-head'>
                    <h2 id='recent-title'>{isSpanish ? 'Obras recientes' : 'Recent work'}</h2>
                    <Link className='home__more' to='/portfolio'>{isSpanish ? 'Todos los proyectos' : 'All projects'} <i className='fas fa-arrow-right' aria-hidden='true'></i></Link>
                </div>
                <ul className='recent-list'>
                    {recentProjects.map((proyecto) => (
                        <li key={proyecto.id}>
                            <Link to='/portfolio' className='recent-item'>
                                <img src={require(`../assets/screenshots/${proyecto.imagenes.toLowerCase()}1.png`)} alt='' loading='lazy' width='640' height='400' />
                                <span className='recent-item__title'>{isSpanish ? proyecto.tituloEsp : proyecto.tituloEng}</span>
                                <span className='recent-item__meta tabular'>{isSpanish ? proyecto.fechaRealizacionEsp : proyecto.fechaRealizacionEng}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}
