import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { AppsComponent } from './AppsComponent';
import { LanguageContext } from './languageContext';
import apps from '../data/apps.json';

test('links every live app under the Proyectos heading', () => {
    render(
        <LanguageContext.Provider value={{ isSpanish: true }}>
            <AppsComponent />
        </LanguageContext.Provider>
    );

    expect(screen.getByRole('heading', { name: 'Proyectos' })).toBeInTheDocument();
    apps.forEach(({ nombre, link }) => {
        expect(screen.getByRole('link', { name: nombre })).toHaveAttribute('href', link);
    });
});
