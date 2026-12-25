import React, { useContext } from 'react';
import { LanguageContext } from './languageContext';
import { PortfolioItemModalComponent } from './PortfolioItemModalComponent';
import { useProjectSheet } from './useProjectSheet';

export const PortfolioItemComponent = ({ proyecto }) => {
    const { isSpanish } = useContext(LanguageContext);
    const slug = proyecto.imagenes.toLowerCase();
    const { isOpen, open, close, shareUrl } = useProjectSheet(slug);
    const titulo = isSpanish ? proyecto.tituloEsp : proyecto.tituloEng;

    return (
        <>
            <button type='button' className='obra' onClick={open} aria-haspopup='dialog'>
                <img
                    src={require(`../assets/screenshots/${slug}1.thumb.webp`)}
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
                showModal={isOpen}
                handleClose={close}
                shareUrl={shareUrl} />
        </>
    )
}
