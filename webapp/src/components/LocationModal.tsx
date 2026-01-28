import React from 'react';
import {Client4} from 'mattermost-redux/client';

type Props = {
    channelId: string;
    onClose: () => void;
};

export default function LocationModal({channelId, onClose}: Props) {
    return (
        <div style={{padding: '20px'}}>
            <h2>📍 Compartilhar localização</h2>

            <p>Clique no botão abaixo para compartilhar sua localização atual.</p>

            <button
                onClick={() => {
                    navigator.geolocation.getCurrentPosition(
                        (pos) => {
                            Client4.createPost({
                                channel_id: channelId,
                                type: 'custom_location',
                                props: {
                                    lat: pos.coords.latitude,
                                    lng: pos.coords.longitude,
                                },
                            });

                            onClose();
                        },
                        () => {
                            alert('Permissão de localização negada.');
                        },
                    );
                }}
                style={{padding: '10px', fontSize: '16px'}}
            >
                📍 Compartilhar localização
            </button>
        </div>
    );
}
