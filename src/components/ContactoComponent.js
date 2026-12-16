import React, { useContext } from 'react';
import { LanguageContext } from './languageContext';
import { Link } from 'react-router-dom';
import PdfSpanish from "../assets/CVDarioVillar.pdf";
import PdfEnglish from "../assets/ResumeDarioVillar.pdf";
import { allCerts } from '../assets/certificates';

const byNewestFirst = (firstItem, secondItem) => new Date(secondItem.completionDate) - new Date(firstItem.completionDate);
const certHref = (cert) => (cert.src.endsWith(".pdf") ? ('/certificates/' + cert.src) : cert.src);

export const ContactoComponent = () => {
    const { isSpanish } = useContext(LanguageContext);
    const cvPdf = isSpanish ? PdfSpanish : PdfEnglish;
    const fields = [
        { id: 'contact-name', name: 'Nombre', type: 'text', label: isSpanish ? 'Nombre' : 'Name', autoComplete: 'name' },
        { id: 'contact-subject', name: 'Asunto', type: 'text', label: isSpanish ? 'Asunto' : 'Subject', autoComplete: 'off' },
        { id: 'contact-mail', name: 'Mail', type: 'email', label: isSpanish ? 'Correo electrónico' : 'Email address', autoComplete: 'email', spellCheck: false },
    ];

    return (
        <main id='main' className='page contacto'>
            <header className='page__head'>
                <h1 id='tituloContacto'>{isSpanish ? 'Contacto' : 'Contact'}</h1>
            </header>

            <div className='contacto__docs'>
                <section className='contacto__cv' aria-labelledby='tituloCV'>
                    <h2 id='tituloCV'>{isSpanish ? 'Curriculum Vitae' : 'Resume'}</h2>
                    <iframe src={cvPdf} id="iframeCV" title='CV Dario Villar'></iframe>
                    <div className='contacto__actions'>
                        <Link to='/cv' className='btn-obra btn-obra--ghost'>{isSpanish ? 'Vista previa' : 'Preview'}</Link>
                        <a href={cvPdf} className='btn-obra' id="descargarCV" download>
                            <i className='fas fa-download' aria-hidden='true'></i>
                            {isSpanish ? 'Descargar' : 'Download'}
                        </a>
                    </div>
                </section>

                <section className='contacto__certs' aria-labelledby='tituloCerts'>
                    <h2 id='tituloCerts'>{isSpanish ? 'Mis certificados' : 'My certificates'}</h2>
                    <div className='certs-scroll' tabIndex='0' role='region' aria-labelledby='tituloCerts'>
                        <table className='certs'>
                            <thead>
                                <tr>
                                    <th scope='col'>{isSpanish ? 'Emisor' : 'Issuer'}</th>
                                    <th scope='col'>{isSpanish ? 'Certificado' : 'Certificate'}</th>
                                    <th scope='col'><span className='sr-only'>{isSpanish ? 'Abrir' : 'Open'}</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...allCerts].sort(byNewestFirst).map((cert) => {
                                    const name = isSpanish ? cert.nameEsp : cert.nameEng;
                                    return (
                                        <tr key={cert.id}>
                                            <td>{cert.issuer}</td>
                                            <td>{name}</td>
                                            <td>
                                                <a href={certHref(cert)} target="_blank" rel="noreferrer"
                                                    aria-label={`${isSpanish ? 'Abrir certificado' : 'Open certificate'}: ${name}`}>
                                                    <i className='fas fa-file' aria-hidden='true'></i>
                                                </a>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>

            <section className='cartel contacto__form' aria-labelledby='tituloMensaje'>
                <h2 id="tituloMensaje">{isSpanish ? 'Enviar un mensaje' : 'Send a message'}</h2>
                <form action='https://formsubmit.co/1baa31af5cc41afbd1db00ea820f4407' method='post'>
                    <div className='form-grid'>
                        {fields.map((field) => (
                            <div className='field' key={field.id}>
                                <label htmlFor={field.id}>{field.label}</label>
                                <input type={field.type} id={field.id} name={field.name} autoComplete={field.autoComplete} spellCheck={field.spellCheck} />
                            </div>
                        ))}
                        <div className='field field--wide'>
                            <label htmlFor='contact-message'>{isSpanish ? 'Mensaje' : 'Message'}</label>
                            <textarea id='contact-message' name='Mensaje' rows='7'></textarea>
                        </div>
                    </div>
                    <button type='submit' className='btn-obra' id='botonMail'>{isSpanish ? 'Enviar' : 'Send'}</button>
                </form>
            </section>
        </main>
    )
}
