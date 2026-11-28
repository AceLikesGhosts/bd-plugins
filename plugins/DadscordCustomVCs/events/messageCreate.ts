import ChannelStore from '@lib/stores/ChannelStore';
import type { Message } from '@lib/stores/MessageStore';
import UserStore from '@lib/stores/UserStore';
import VoiceStateStore from '@lib/stores/VoiceStateStore';
import DadscordAutoBans, { DADSCORD_GUILD_ID, logger, NotificationEvents, ownsVoiceChat } from '..';
import { DADSCORD_VC_BOT_ID, newVoiceController } from '../voiceController';


type MessageCreateEvent = {
    type: 'MESSAGE_CREATE',
    guildId: string;
    channelId: string;
    message: Message;
    optimistic: boolean;
    isPushNotification: boolean;
};


export const onMessageCreate = (e: MessageCreateEvent) => {
    if(e.guildId !== DADSCORD_GUILD_ID && e.guildId !== undefined) return;
    if(!VoiceStateStore.isInChannel(e.channelId)) return;

    const channel = ChannelStore.getChannel(e.channelId);
    const authorId = e.message.author.id;

    const weOwnVC = ownsVoiceChat(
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