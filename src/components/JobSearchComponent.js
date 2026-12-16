import React, { useContext, useState } from 'react';
import { LanguageContext } from './languageContext';
import search from '../data/jobSearch.json';
import careerOps from '../data/careerOps.json';

const CLOSED = ['Cerrado', 'Descartado'];

const External = ({ url, children }) => (
    url ? <a href={url} target='_blank' rel='noopener noreferrer'>{children}</a> : <>{children}</>
);

const Draft = ({ title, text, isSpanish }) => {
    const [copied, setCopied] = useState(false);
    const copy = () => navigator.clipboard.writeText(text).then(() => setCopied(true), () => setCopied(false));

    return (
        <details className='js-draft'>
            <summary>{title}</summary>
            <pre>{text}</pre>
            <button type='button' onClick={copy}>
                {copied ? (isSpanish ? 'Copiado' : 'Copied') : (isSpanish ? 'Copiar' : 'Copy')}
            </button>
        </details>
    );
};

const Applications = ({ items }) => (
    <ul className='js-list'>
        {items.map((item) => (
            <li key={item.name}>
                <span className='js-status'>{item.status}</span>
                <h3><External url={item.url}>{item.name}</External></h3>
                <p>{[item.fit, item.note].filter(Boolean).join(' · ')}</p>
            </li>
        ))}
    </ul>
);

const JobSearchComponent = () => {
    const { isSpanish } = useContext(LanguageContext);
    const open = search.applications.filter((a) => !CLOSED.includes(a.status));
    const closed = search.applications.filter((a) => CLOSED.includes(a.status));
    const groups = [...new Set(search.tasks.map((t) => t.group))];
    const t = (es, en) => (isSpanish ? es : en);

    return (
        <main className='js-page' id='main'>
            <h1>{t('Mi búsqueda', 'My job search')}</h1>
            <p>{search.goal}</p>
            <p className='js-meta'>
                {t('Actualizado', 'Updated')} {search.updated} · <a href='/jobs'>Job Board</a> · <a href='/interviews'>{t('Entrevistas', 'Interviews')}</a>
            </p>

            <h2>{t('Avisos en curso', 'Open applications')}</h2>
            <Applications items={open} />
            <details>
                <summary>{t('Cerrados y descartados', 'Closed and discarded')} ({closed.length})</summary>
                <Applications items={closed} />
            </details>

            <h2>{t('Borradores', 'Drafts')}</h2>
            {search.drafts.map((d) => <Draft key={d.title} {...d} isSpanish={isSpanish} />)}

            <h2>{t('Pendientes', 'To do')}</h2>
            {groups.map((group) => (
                <section key={group}>
                    <h3>{group}</h3>
                    <ul>{search.tasks.filter((x) => x.group === group).map((x) => <li key={x.text}>{x.text}</li>)}</ul>
                </section>
            ))}

            <h2>{t('Preparar entrevistas', 'Interview prep')}</h2>
            <ul>{search.interview.map((x) => <li key={x}>{x}</li>)}</ul>

            <h2>career-ops</h2>
            <p>{t('Avisos encontrados por el escaneo del', 'Offers found by the scan of')} {careerOps.updated}. {t('Todavía sin puntuar.', 'Not scored yet.')}</p>
            <ul>
                {careerOps.offers.map((o) => (
                    <li key={o.url}>
                        <External url={o.url}>{o.company} · {o.title}</External> ({o.location})
                    </li>
                ))}
            </ul>

            <h2>{t('Bolsas y guías', 'Boards and guides')}</h2>
            <ul>{search.resources.map((r) => <li key={r.name}><External url={r.url}>{r.name}</External></li>)}</ul>
        </main>
    );
};

export default JobSearchComponent;
