import React, { useContext } from 'react';
import { LanguageContext } from './languageContext';

export const SobreMiDescripcionComponent = ({ item }) => {
    const { isSpanish } = useContext(LanguageContext);

    return (
        <>
            <div className='sheet__text'>
                <h2 id={`sheet-${item.id}`}>{isSpanish ? item.tituloEsp : item.tituloEng}</h2>
                <p className='descripcion'>{isSpanish ? item.descripcionEsp : item.descripcionEng}</p>
            </div>
            <figure className='sheet__photo'>
                <img src={require(`../assets/${item.imagen}.jpg`)} alt={item.imagenAlt} loading='lazy' />
            </figure>
        </>
    )
}
