import React, { useContext } from 'react';
import { Image, Modal, Carousel } from 'react-bootstrap'
import { WordleImages, ViajesImages, FacultadImages, HelplabImages, CAHImages, QWQImages, ArgImages, DarioVillarImages, SyzygyImages, NextPlanImages, EssenImages, OncImages, ConeicImages, MagaliImages } from '../assets/screenshots';
import { LanguageContext } from './languageContext';

export const PortfolioItemModalComponent = ({ proyecto, showModal, handleClose }) => {
    const { isSpanish } = useContext(LanguageContext);
    const images = {
        Wordle: WordleImages,
        Viajes: ViajesImages,
        Facultad: FacultadImages,
        Helplab: HelplabImages,
        CAH: CAHImages,
        QWQ: QWQImages,
        Arg: ArgImages,
        DarioVillar: DarioVillarImages,
        Syzygy: SyzygyImages,
        NextPlan: NextPlanImages,
        Essen: EssenImages,
        Onc: OncImages,
        Coneic: ConeicImages,
        Magali: MagaliImages
    }

    const titulo = isSpanish ? proyecto.tituloEsp : proyecto.tituloEng;

    return (
        <Modal show={showModal} onHide={handleClose} size='xl' className='obra-modal' aria-labelledby={`obra-title-${proyecto.id}`}>
            <Modal.Header closeButton closeLabel={isSpanish ? 'Cerrar' : 'Close'}>
                <Modal.Title id={`obra-title-${proyecto.id}`}>{titulo}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Carousel interval={null} className='obra-modal__carousel'
                    prevLabel={isSpanish ? 'Anterior' : 'Previous'} nextLabel={isSpanish ? 'Siguiente' : 'Next'}>
                    {images[`${proyecto.imagenes}`].map((x, i) => (
                        <Carousel.Item key={x.src}>
                            <Image
                                className="d-block w-100"
                                src={x.src}
                                alt={`${titulo}, ${isSpanish ? 'captura' : 'screenshot'} ${i + 1}`}
                            />
                        </Carousel.Item>
                    ))}
                </Carousel>
                <div className='obra-modal__info'>
                    <dl className='obra-modal__fields'>
                        <div className='cartel__row'>
                            <dt>{isSpanish ? 'Fecha' : 'Date'}</dt>
                            <dd>{isSpanish ? proyecto.fechaRealizacionEsp : proyecto.fechaRealizacionEng}</dd>
                        </div>
                        <div className='cartel__row'>
                            <dt>{isSpanish ? 'Plazo' : 'Duration'}</dt>
                            <dd>{isSpanish ? proyecto.duracionEsp : proyecto.duracionEng}</dd>
                        </div>
                        {proyecto.tecnologiasUtilizadas.length > 0 && (
                            <div className='cartel__row'>
                                <dt>{isSpanish ? 'Tecnologías utilizadas' : 'Used technologies'}</dt>
                                <dd>{proyecto.tecnologiasUtilizadas.join(' · ')}</dd>
                            </div>
                        )}
                    </dl>
                    <div className='obra-modal__text'>
                        <p>{isSpanish ? proyecto.descripcionEsp : proyecto.descripcionEng}</p>
                        {(proyecto.mejorasEsp && proyecto.mejorasEsp !== '') && (
                            <p><strong>{isSpanish ? 'Proyecto: ' : 'Project: '}</strong>{isSpanish ? proyecto.mejorasEsp : proyecto.mejorasEng}</p>
                        )}
                        <div className='obra-modal__actions'>
                            {proyecto.pageLink && (
                                <a className='btn-obra' href={proyecto.pageLink}>
                                    <i className='fas fa-external-link-alt' aria-hidden='true'></i>
                                    {isSpanish ? 'Ir a la página' : 'Go to page'}
                                </a>
                            )}
                            {proyecto.gitHubLink && (
                                <a className='btn-obra btn-obra--ghost' href={proyecto.gitHubLink}>
                                    <i className='fab fa-github' aria-hidden='true'></i>
                                    {isSpanish ? 'Ver en GitHub' : 'Watch on GitHub'}
                                </a>
                            )}
                            {(!proyecto.pageLink && !proyecto.gitHubLink) && (
                                <button type='button' className='btn-obra' onClick={handleClose}>
                                    {isSpanish ? 'Volver' : 'Go back'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    )
}
