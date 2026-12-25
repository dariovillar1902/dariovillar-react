import React, { Component, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { LanguageContext } from './languageContext';

const LoadError = () => {
    const { isSpanish } = useContext(LanguageContext);

    return (
        <main id='main' className='page' role='alert'>
            <p>{isSpanish ? 'No se pudo cargar esta página. Revisá la conexión y volvé a intentar.' : 'This page could not load. Check your connection and try again.'}</p>
            <button type='button' className='btn-obra' onClick={() => window.location.reload()}>
                {isSpanish ? 'Recargar página' : 'Reload page'}
            </button>
        </main>
    );
};

// Error boundaries have no hook equivalent.
export class ErrorBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? <LoadError /> : this.props.children;
    }
}

// Keyed by path, so leaving a failed page clears the error.
export const RouteBoundary = ({ children }) => <ErrorBoundary key={useLocation().pathname}>{children}</ErrorBoundary>;
