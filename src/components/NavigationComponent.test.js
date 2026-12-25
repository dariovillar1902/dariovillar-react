import '../testPolyfills';
import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import { NavbarComponent } from './NavbarComponent';
import { RouteBoundary } from './ErrorBoundary';
import { LanguageContext } from './languageContext';
import { DarkModeContext } from './darkModeContext';

const renderWithProviders = (children) => render(
    <DarkModeContext.Provider value={{ darkMode: true, toggleDarkMode: () => {} }}>
        <LanguageContext.Provider value={{ isSpanish: true, toggleLanguage: () => {} }}>
            <MemoryRouter>{children}</MemoryRouter>
        </LanguageContext.Provider>
    </DarkModeContext.Provider>
);

test('a menu link changes the page without reloading and marks it as current', () => {
    window.scrollTo = jest.fn();
    renderWithProviders(
        <>
            <NavbarComponent />
            <Routes>
                <Route path='/' element={<p>inicio</p>} />
                <Route path='/contacto' element={<p>pantalla de contacto</p>} />
            </Routes>
        </>
    );

    fireEvent.click(screen.getByRole('link', { name: 'Contacto' }));

    expect(screen.getByText('pantalla de contacto')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute('aria-current', 'page');
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
});

test('a page whose code fails to download says how to recover', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const Broken = () => { throw new Error('ChunkLoadError'); };

    renderWithProviders(
        <>
            <Link to='/otra'>otra</Link>
            <RouteBoundary>
                <Routes>
                    <Route path='/' element={<Broken />} />
                    <Route path='/otra' element={<p>otra pantalla</p>} />
                </Routes>
            </RouteBoundary>
        </>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo cargar esta página');
    expect(screen.getByRole('button', { name: 'Recargar página' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'otra' }));

    expect(screen.getByText('otra pantalla')).toBeInTheDocument();
});
