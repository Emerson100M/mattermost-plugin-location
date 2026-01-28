import React from 'react';

export default function LocationPost(props: any) {
    const {post} = props;

    const {lat, lng} = post.props;

    return (
        <div style={{padding: 10}}>
            📍 <strong>Localização compartilhada</strong><br />
            <a
                href={`https://www.google.com/maps?q=${lat},${lng}`}
                target="_blank"
                rel="noreferrer"
            >
                Abrir no mapa
            </a>
        </div>
    );
}
