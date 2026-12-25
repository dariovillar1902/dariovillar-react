import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { Navbar, Nav } from 'react-bootstrap';
import logo from '../assets/favicon.png';
import { DarkModeComponent } from './DarkModeComponent';
import { LanguageComponent } from './LanguageComponent';
import { LanguageContext } from './languageContext';

export const NavbarComponent = () => {
    const { isSpanish } = useContext(LanguageContext);
    const { pathname } = useLocation();
    const navigationType = useNavigationType();
    const [expanded, setExpanded] = useState(false);
    const path = pathname.replace(/\/$/, '') || '/';
    const isCurrent = (href) => (href === '/' ? path === '/' : path.startsWith(href));

    // A new page starts at the top with the menu closed; back and forward keep their place.
    useEffect(() => {
        setExpanded(false);
        if (navigationType === 'PUSH') window.scrollTo(0, 0);
    }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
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
            <Navbar expand='lg' className='site-nav' expanded={expanded} onToggle={setExpanded}>
                <Navbar.Brand as={Link} to='/' className='site-brand'>
                    <img src={logo} className='site-brand__mark' alt='' width='28' height='28' />
                    <span translate='no'>Darío Villar</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls='site-nav-links' className='site-nav__toggle' aria-label={isSpanish ? 'Abrir menú' : 'Open menu'} />
                <Navbar.Collapse id='site-nav-links' className='site-nav__collapse'>
                    <Nav as='ul' className='site-nav__links'>
                        {links.map(({ href, label }) => (
                            <li key={href}>
                                <Nav.Link as={Link} to={href} onClick={() => setExpanded(false)} aria-current={isCurrent(href) ? 'page' : undefined}>{label}</Nav.Link>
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
