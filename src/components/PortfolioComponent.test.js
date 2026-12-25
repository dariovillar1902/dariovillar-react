import '../testPolyfills';
import React from 'react';
import '@testing-library/jest-dom';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { PortfolioComponent } from './PortfolioComponent';
import { LanguageContext } from './languageContext';
import proyectos from '../data/proyectos.json';

let currentSearch;
let goBack;

const RouterProbe = () => {
    currentSearch = useLocation().search;
    const navigate = useNavigate();
    goBack = () => navigate(-1);
    return null;
};

const renderAt = (url) => render(
    <LanguageContext.Provider value={{ isSpanish: true }}>
        <MemoryRouter initialEntries={[url]}>
            <PortfolioComponent />
            <RouterProbe />
        </MemoryRouter>
    </LanguageContext.Provider>
);

const cards = () => screen.queryAllByRole('button', { name: /Ver este proyecto/ });

test('shows every work when no filter is set', () => {
    renderAt('/portfolio');

    expect(cards()).toHaveLength(proyectos.length);
    expect(screen.getByRole('button', { name: /Todos/ })).toHaveAttribute('aria-pressed', 'true');
});

test('a stack in the address filters the works and is announced', () => {
    renderAt('/portfolio?stack=react');

    expect(cards().length).toBeGreaterThan(0);
    expect(cards().length).toBeLessThan(proyectos.length);
    expect(screen.queryByRole('button', { name: /Wordle|Viajes99/ })).toHaveAccessibleName(/Wordle/);
    expect(screen.getByRole('status')).toHaveTextContent(`${cards().length} de ${proyectos.length}`);
});

test('pressing a filter writes it to the address and pressing all clears it', () => {
    renderAt('/portfolio');

    fireEvent.click(screen.getByRole('button', { name: /^SQL/ }));
    expect(currentSearch).toBe('?stack=sql');

    fireEvent.click(screen.getByRole('button', { name: /Todos/ }));
    expect(currentSearch).toBe('');
});

test('an unknown stack shows everything', () => {
    renderAt('/portfolio?stack=cobol');

    expect(cards()).toHaveLength(proyectos.length);
});

test('a project link opens its sheet', () => {
    renderAt('/portfolio?obra=wordle');

    expect(screen.getByRole('dialog', { name: 'Wordle - Español' })).toBeInTheDocument();
});

test('opening a card gives it an address and going back closes it', async () => {
    renderAt('/portfolio');

    fireEvent.click(screen.getByRole('button', { name: /Wordle/ }));
    expect(currentSearch).toBe('?obra=wordle');

    act(() => goBack());
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

test('closing a sheet reached by link keeps the filter and drops the project', async () => {
    renderAt('/portfolio?stack=react&obra=wordle');

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));

    expect(currentSearch).toBe('?stack=react');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

test('copies the address of the open project', async () => {
    const writeText = jest.fn().mockResolvedValue();
    Object.assign(navigator, { clipboard: { writeText } });
    renderAt('/portfolio?obra=wordle');

    fireEvent.click(screen.getByRole('button', { name: 'Copiar enlace' }));

    expect(writeText).toHaveBeenCalledWith('http://localhost/portfolio?obra=wordle');
    // findByText: role queries over every card are too slow to poll on a busy machine.
    expect(await screen.findByText('Enlace copiado', {}, { timeout: 5000 })).toBeInTheDocument();
});

test('shows the address to copy by hand when the clipboard is blocked', async () => {
    Object.assign(navigator, { clipboard: { writeText: jest.fn().mockRejectedValue(new Error('denied')) } });
    renderAt('/portfolio?obra=wordle');

    fireEvent.click(screen.getByRole('button', { name: 'Copiar enlace' }));

    expect(await screen.findByDisplayValue('http://localhost/portfolio?obra=wordle', {}, { timeout: 5000 })).toBeInTheDocument();
});

test('a filtered view puts the works first', () => {
    renderAt('/portfolio?stack=sql');

    expect(screen.queryByRole('heading', { name: 'Proyectos' })).not.toBeInTheDocument();
});

test('a shared project opens even when the filter would hide it', () => {
    renderAt('/portfolio?stack=sql&obra=wordle');

    expect(screen.getByRole('dialog', { name: 'Wordle - Español' })).toBeInTheDocument();
});
