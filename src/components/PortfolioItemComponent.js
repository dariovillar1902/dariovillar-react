import React, { useContext, useState } from 'react';
import { LanguageContext } from './languageContext';
import { PortfolioItemModalComponent } from './PortfolioItemModalComponent';

export const PortfolioItemComponent = ({ proyecto }) => {
    const { isSpanish } = useContext(LanguageContext);
    const [showModal, setShowModal] = useState(false);
    const titulo = isSpanish ? proyecto.tituloEsp : proyecto.tituloEng;

    return (
        <>
            <button type='button' className='obra' onClick={() => setShowModal(true)} aria-haspopup='dialog'>
                <img
                    src={require(`../assets/screenshots/${proyecto.imagenes.toLowerCase()}1.png`)}
                    className='obra__render'
                    alt=''
                    loading='lazy'
                    width='640'
                    height='400' />
                <span className='obra__title'>{titulo}</span>
                <span className='obra__fields'>
                    <span className='obra__row'>
                        <span className='obra__label'>{isSpanish ? 'Fecha' : 'Date'}</span>
                        <span className='tabular'>{isSpanish ? proyecto.fechaRealizacionEsp : proyecto.fechaRealizacionEng}</span>
                    </span>
                    <span className='obra__row'>
                        <span className='obra__label'>{isSpanish ? 'Plazo' : 'Duration'}</span>
                        <span className='tabular'>{isSpanish ? proyecto.duracionEsp : proyecto.duracionEng}</span>
                    </span>
                    <span className='obra__row'>
                        <span className='obra__label'>Stack</span>
                        <span>{proyecto.tecnologiasUtilizadas.join(' · ')}</span>
                    </span>
                </span>
                <span className='obra__action'>
                    {isSpanish ? 'Ver este proyecto' : 'Watch this project'}
                    <i className='fas fa-arrow-right' aria-hidden='true'></i>
                </span>
            </button>
            <PortfolioItemModalComponent
                proyecto={proyecto}
                showModal={showModal}
                handleClose={() => setShowModal(false)} />
        </>
    )
}
