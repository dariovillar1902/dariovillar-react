import React, { useContext, useState } from 'react';
import { LanguageContext } from './languageContext';

export const CopyLinkComponent = ({ url }) => {
    const { isSpanish } = useContext(LanguageContext);
    const [status, setStatus] = useState('idle');

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setStatus('copied');
        } catch {
            // In-app browsers can block the clipboard: show the address instead.
            setStatus('blocked');
        }
    };

    const copied = status === 'copied';

    return (
        <>
            <button type='button' className='btn-obra btn-obra--ghost' onClick={copy}>
                <i className={'fas ' + (copied ? 'fa-check' : 'fa-link')} aria-hidden='true'></i>
                <span aria-live='polite'>
                    {copied ? (isSpanish ? 'Enlace copiado' : 'Link copied') : (isSpanish ? 'Copiar enlace' : 'Copy link')}
                </span>
            </button>
            <div className='obra-modal__url' role='status'>
                {status === 'blocked' && (
                    <label>
                        {isSpanish ? 'No se pudo copiar. Copialo desde acá:' : 'Could not copy. Copy it from here:'}
                        <input type='text' readOnly value={url} onFocus={(event) => event.target.select()} />
                    </label>
                )}
            </div>
        </>
    );
};
