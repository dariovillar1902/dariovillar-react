import React, { useContext } from 'react';
import { DarkModeContext } from './darkModeContext';

const CVCursoComponent = ({ titulo, issuer, fecha, horas, stack }) => {
    const { darkMode } = useContext(DarkModeContext);
    return (
        <div className='divCurso'>
            <div className='workTitle'>
                <div className='workTitleLeft'>
                    <span className='workIcon' aria-hidden='true'></span>
                    <h4 className="titulo workJobTitle workJobTitle--course">{titulo}</h4>
                    <span className="cvtext workEmpresa">, {issuer}</span>
                </div>
                <span className="cvtext workFecha">{fecha}{horas ? ` · ${horas}h` : ''}</span>
            </div>
            {stack.length > 0 && (
                <p className={"cvtext textoCurso " + (darkMode ? 'whiteText' : 'blackText')}>
                    {stack.join(' · ')}
                </p>
            )}
        </div>
    )
}

export default CVCursoComponent;
