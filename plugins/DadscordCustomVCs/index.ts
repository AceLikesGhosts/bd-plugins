import Logger from '@lib/logger';
import Dispatcher from '@lib/modules/Dispatcher';
import { Channel } from '@lib/stores/ChannelStore';
import type { Cancel, Plugin } from 'betterdiscord';
import { Settings } from './components/Settings';
import meta from './config.json';
import { onMessageCreate } from './events/messageCreate';
import { onVoiceStateUpdate } from './events/voiceStateUpdate';
import { PatchCallUser } from './patches/PatchCallUser';
import { PatchInteractionModalCreate } from './patches/PatchInteractionModalCreate';
import PatchUserContext from './patches/PatchUserContext';
export { meta };

export const DADSCORD_GUILD_ID = '319560327719026709';

const DADSCORD_OWNERSHIP_PERMISSION_BITFIELD = 2150697984n;
export const ownsVoiceChat = (userId: string, permissionOverwrites: Channel['permissionOverwrites_']) => permissionOverwrites?.[userId]?.allow === DADSCORD_OWNERSHIP_PERMISSION_BITFIELD;

export type AutoBanContext = {
    timestamp: Date;
    reason: string | null;
};

export const NotificationEvents = {
    VOICE_AUTOCLAIM: 1 << 1,
    NEW_VOICE_CONTROLLER: 1 << 2,
    FAILED_TO_FIND_VOICE_CONTROLLER: 1 << 3,
    AUTOBAN_NAME_FILTERING_SUCCESS: 1 << 4,
    AUTOBAN_ID_BLACKLIST_SUCCESS: 1 << 5,
    CONTEXT_MENU_ADDED_TO_AUTOBANS: 1 << 6,
    CONTEXT_MENU_REMOVED_FROM_AUTOBANS: 1 << 7,
};


export const DefaultSettings = {
    showVoiceOwnerIcon: true,
    autoClaimVoiceChat: true,

    autoBanUserIds: new Map<string, AutoBanContext>(),
    // regex based name filtering
    // /thing/ = regex
    // thing = string contains
    nameFiltering: new Set<string>(),

    // list of places to show notifications for
    showNotificationsFor: 254 as number,
};

interface TimestampProps {
    timestamp: any;
    id?: string;
}

export type TimestampComponent = React.FunctionComponent<TimestampProps>;

let timestampComponent: TimestampComponent;

export const logger = new Logger(meta);
export default class DadscordAutoBans implements Plugin {
    static settings: typeof DefaultSettings = DefaultSettings;
    static userContextCancel: Cancel;

    public async start() {
        logger.log('loading settings');

        const loadedSettings = BdApi.Data.load(meta.name, 'settings') ?? {};
        DadscordAutoBans.settings = {
            ...DefaultSettings,
            ...loadedSettings,
            autoBanUserIds: new Map(
                Object.entries(loadedSettings.autoBanUserIds ?? {}).map(
                    ([id, ctx]: [string, any]) => [
                        id,
                        { ...ctx, timestamp: new Date(ctx.timestamp) }
                    ]
                )
            ),
            nameFiltering: new Set(loadedSettings.nameFiltering ?? []),
        };

        DadscordAutoBans.settings.autoBanUserIds.set('1462469900764446905', { reason: "", timestamp: new Date(0) });
        DadscordAutoBans.settings.autoBanUserIds.set('1418532324886183946', { reason: "", timestamp: new Date(0) });
        DadscordAutoBans.userContextCancel = PatchUserContext();
        PatchCallUser();

        Dispatcher._interceptors.push(PatchInteractionModalCreate);

        Dispatcher.subscribe('MESSAGE_CREATE', onMessageCreate);
        Dispatcher.subscribe('VOICE_STATE_UPDATES', onVoiceStateUpdate);
        timestampComponent = (await BdApi.Webpack.waitForModule(BdApi.Webpack.Filters.byStrings('timestampFormat', 'timestamp'), { searchExports: true }));
    }


    public stop(): void {
        logger.log('saving settings');

        saveSettings();

        BdApi.Patcher.unpatchAll(meta.name);

        DadscordAutoBans.userContextCancel();
        Dispatcher._interceptors.splice(Dispatcher._interceptors.indexOf(PatchInteractionModalCreate), 1);
        Dispatcher.unsubscribe('MESSAGE_CREATE', onMessageCreate);
        Dispatcher.unsubscribe('VOICE_STATE_UPDATES', onVoiceStateUpdate);
    }


    public getSettingsPanel() {
        return () => {
            return Settings({ Timestamp: timestampComponent })
        };
    }
}

export const saveSettings = () => {
    BdApi.Data.save(meta.name, 'settings', {
        ...DadscordAutoBans.settings,
        autoBanUserIds: Object.fromEntries(DadscordAutoBans.settings.autoBanUserIds),
        nameFiltering: [...DadscordAutoBans.settings.nameFiltering],
    });
};