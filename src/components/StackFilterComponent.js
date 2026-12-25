import React, { useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { STACK_FILTERS, filterByStack } from '../data/stackFilters';
import { LanguageContext } from './languageContext';

export const StackFilterComponent = ({ projects, activeId }) => {
    const { isSpanish } = useContext(LanguageContext);
    const [, setSearchParams] = useSearchParams();
    const shown = filterByStack(projects, activeId).length;
    const options = [{ id: null, label: isSpanish ? 'Todos' : 'All' }, ...STACK_FILTERS];
    const active = STACK_FILTERS.some(({ id }) => id === activeId) ? activeId : null;

    const select = (id) => setSearchParams(id ? { stack: id } : {}, { replace: true, preventScrollReset: true });

    return (
        <div className='stack-filter'>
            <div className='stack-filter__options' role='group' aria-label={isSpanish ? 'Filtrar por tecnología' : 'Filter by technology'}>
                {options.map(({ id, label }) => (
                    <button type='button' key={label} className='bar-control' aria-pressed={active === id} onClick={() => select(id)}>
                        {label}
                        <span className='stack-filter__count tabular'>{filterByStack(projects, id).length}</span>
                    </button>
                ))}
            </div>
            <p className='stack-filter__status tabular' role='status'>
                {isSpanish ? `${shown} de ${projects.length} obras` : `${shown} of ${projects.length} works`}
            </p>
        </div>
    );
};
