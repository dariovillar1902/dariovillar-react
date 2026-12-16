import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import JobSearchComponent from './JobSearchComponent';
import { LanguageContext } from './languageContext';
import search from '../data/jobSearch.json';

const renderPage = () => render(
    <LanguageContext.Provider value={{ isSpanish: true }}>
        <JobSearchComponent />
    </LanguageContext.Provider>
);

test('lists open applications apart from closed ones', () => {
    renderPage();
    const closed = screen.getByText(/Cerrados y descartados/).closest('details');

    expect(closed).toHaveTextContent('Wonderful y McKinsey');
    expect(closed).not.toHaveTextContent('EPAM');
    expect(screen.getByRole('link', { name: /EPAM/ })).toBeInTheDocument();
});

test('shows every draft with a copy button', () => {
    renderPage();

    expect(screen.getAllByRole('button', { name: 'Copiar' })).toHaveLength(search.drafts.length);
});

test('every link in the data is https', () => {
    [...search.applications, ...search.resources]
        .filter((item) => item.url)
        .forEach((item) => expect(item.url).toMatch(/^https:\/\//));
});
