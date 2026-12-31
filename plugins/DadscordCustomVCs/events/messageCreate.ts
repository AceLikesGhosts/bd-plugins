import ChannelStore from '@lib/stores/ChannelStore';
import type { Message } from '@lib/stores/MessageStore';
import UserStore from '@lib/stores/UserStore';
import VoiceStateStore from '@lib/stores/VoiceStateStore';
import DadscordAutoBans, { logger, NotificationEvents } from '..';
import { DADSCORD_VC_BOT_ID, isDadscord, newVoiceController, ownsVoiceChat as dadscordOwnsVoiceChat } from '../servers/dadscord';


type MessageCreateEvent = {
    type: 'MESSAGE_CREATE',
    guildId: string;
    channelId: string;
    message: Message;
    optimistic: boolean;
    isPushNotification: boolean;
};


export const onMessageCreate = (e: MessageCreateEvent) => {
    // we only need to listen for this if the server is Dadscord, as socalize uses text commands only
    if(e.guildId === undefined) return;
    if(!isDadscord(e.guildId)) return;
    if(!VoiceStateStore.isInChannel(e.channelId)) return;

    const channel = ChannelStore.getChannel(e.channelId);
    const authorId = e.message.author.id;

    const weOwnVC = dadscordOwnsVoiceChat(
        UserStore.getCurrentUser().id,
        channel.permissionOverwrites_
    );

    if(!weOwnVC) {
        return;
    }

    logger.log('got message with contents', e.message.content);
    if(e.message.author.bot && authorId === DADSCORD_VC_BOT_ID
        && e.message.components[1] !== undefined
        && e.message.components[1]?.components[0]?.content?.includes("VC Controller")
    ) {
        handleSettingBotControllerMessage(e);
        return;
    }
};

function handleSettingBotControllerMessage(e: MessageCreateEvent) {
    if((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.NEW_VOICE_CONTROLLER) === NotificationEvents.NEW_VOICE_CONTROLLER) {
        BdApi.UI.showToast('New Voice Controller', { type: 'success' });
    }

    newVoiceController(e.message);
}