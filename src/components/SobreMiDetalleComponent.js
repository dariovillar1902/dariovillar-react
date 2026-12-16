import React, { useContext } from 'react';
import CounterComponent from './CounterComponent';
import { LanguageContext } from './languageContext';

export const SobreMiDetalleComponent = ({ item }) => {
    const { isSpanish } = useContext(LanguageContext);

    return (
        <div className='cartel sheet__ficha'>
            <dl className='sheet__fields'>
                {item.counters && item.counters.map((counter) => (
                    <div className='cartel__row' key={counter.textoEng}>
                        <dt>{isSpanish ? counter.textoEsp : counter.textoEng}</dt>
                        <dd className='sheet__figure'><CounterComponent countTo={counter.countTo} />{counter.cuentaDe}</dd>
                    </div>
                ))}
            </dl>
            <div className='avance'>
                <div className='avance__label'>
                    <span>{isSpanish ? 'Avance' : 'Progress'}</span>
                    <span>{item.progreso}</span>
                </div>
                <div className='avance__track' aria-hidden='true'>
                    <div className='avance__fill' id={item.idProgreso}></div>
                </div>
            </div>
            {item.botones && (
                <div className='sheet__actions'>
                    {item.botones.map((boton) => (
                        <a key={boton.link + boton.textoEng} href={boton.link} className='btn-obra'>
                            {isSpanish ? boton.textoEsp : boton.textoEng}
                        </a>
                    ))}
                </div>
            )}
        </div>
    )
}
