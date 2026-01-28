import manifest from 'manifest';
import type {Store} from 'redux';
import type {GlobalState} from '@mattermost/types/store';
import type {PluginRegistry} from 'types/mattermost-webapp';

import {Client4} from 'mattermost-redux/client';

export default class Plugin {
    public initialize(registry: PluginRegistry, store: Store<GlobalState>) {
        console.log('📍 Plugin de localização carregado');

        // BOTÃO NO TOPO DO CANAL
        registry.registerChannelHeaderButtonAction(
            '📍',
            () => {
                const state = store.getState();
                const channelId = state.entities.channels.currentChannelId;

                if (!channelId) {
                    return;
                }

                if (!navigator.geolocation) {
                    alert('Geolocalização não suportada.');
                    return;
                }

                navigator.geolocation.getCurrentPosition(
                    (pos) => {
			Client4.createPost({
			    channel_id: channelId,
			    message: `📍 Localização compartilhada
			Latitude: ${pos.coords.latitude}
			Longitude: ${pos.coords.longitude}
			https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`,
			    props: {
			        lat: pos.coords.latitude,
			        lng: pos.coords.longitude,
			    },
			});
                    },
                    () => {
                        alert('Permissão de localização negada.');
                    },
                );
            },
            'Compartilhar localização',
        );
    }
}

declare global {
    interface Window {
        registerPlugin(pluginId: string, plugin: Plugin): void;
    }
}

window.registerPlugin(manifest.id, new Plugin());
