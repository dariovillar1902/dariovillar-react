import React, { useContext } from 'react';
import { LanguageContext } from './languageContext';
import { PortfolioItemModalComponent } from './PortfolioItemModalComponent';
import { useProjectSheet } from './useProjectSheet';

// Card widths: the featured card spans the column and gives the render 3/5 of it.
const SIZES = '(min-width: 900px) 380px, 100vw';
const FEATURED_SIZES = '(min-width: 900px) 700px, 100vw';

export const PortfolioItemComponent = ({ proyecto, featured = false }) => {
    const { isSpanish } = useContext(LanguageContext);
    const slug = proyecto.imagenes.toLowerCase();
    const thumb = require(`../assets/screenshots/${slug}1.thumb.webp`);
    const full = require(`../assets/screenshots/${slug}1.webp`);
    const { isOpen, open, close, shareUrl } = useProjectSheet(slug);
    const titulo = isSpanish ? proyecto.tituloEsp : proyecto.tituloEng;

    return (
        <>
            <button type='button' className='obra' onClick={open} aria-haspopup='dialog'>
                <img
                    src={thumb}
                    srcSet={`${thumb} 800w, ${full} 1400w`}
                    sizes={featured ? FEATURED_SIZES : SIZES}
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
