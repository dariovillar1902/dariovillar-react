import React from 'react';
import { SobreMiDescripcionComponent } from './SobreMiDescripcionComponent';
import { SobreMiDetalleComponent } from './SobreMiDetalleComponent';

export const SobreMiItemComponent = ({ item }) => {
    const isFlipped = item.id % 2 === 0;

    return (
        <article className={'sheet' + (isFlipped ? ' sheet--flip' : '')} aria-labelledby={`sheet-${item.id}`}>
            <SobreMiDescripcionComponent item={item} />
            <SobreMiDetalleComponent item={item} />
        </article>
    )
}
