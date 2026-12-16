import React, { useContext } from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import logo from '../assets/favicon.png';
import { DarkModeComponent } from './DarkModeComponent';
import { LanguageComponent } from './LanguageComponent';
import { LanguageContext } from './languageContext';

const isCurrent = (href) => {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    return href === '/' ? path === '/' : path.startsWith(href);
};

export const NavbarComponent = () => {
    const { isSpanish } = useContext(LanguageContext);
    const links = [
        { href: '/', label: isSpanish ? 'Inicio' : 'Home' },
        { href: '/sobremi', label: isSpanish ? 'Sobre mí' : 'About me' },
        { href: '/portfolio', label: 'Portfolio' },
        { href: '/cv', label: 'CV' },
        { href: '/contacto', label: isSpanish ? 'Contacto' : 'Contact' },
    ];

    return (
        <header className='site-bar no-print'>
            <a className='skip-link' href='#main'>{isSpanish ? 'Saltar al contenido' : 'Skip to content'}</a>
            <Navbar expand='lg' className='site-nav'>
                <Navbar.Brand href='/' className='site-brand'>
                    <img src={logo} className='site-brand__mark' alt='' width='28' height='28' />
                    <span translate='no'>Darío Villar</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls='site-nav-links' className='site-nav__toggle' aria-label={isSpanish ? 'Abrir menú' : 'Open menu'} />
                <Navbar.Collapse id='site-nav-links' className='site-nav__collapse'>
                    <Nav as='ul' className='site-nav__links'>
                        {links.map(({ href, label }) => (
                            <li key={href}>
                                <Nav.Link href={href} aria-current={isCurrent(href) ? 'page' : undefined}>{label}</Nav.Link>
                            </li>
                        ))}
                    </Nav>
                    <div className='site-nav__controls'>
                        <LanguageComponent />
                        <DarkModeComponent />
                    </div>
                </Navbar.Collapse>
            </Navbar>
        </header>
    )
}
