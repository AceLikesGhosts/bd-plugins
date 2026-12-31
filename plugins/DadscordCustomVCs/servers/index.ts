import { Channel } from '@lib/stores/ChannelStore';
import { isSocalize } from './socalize';
import { isDadscord } from './dadscord';

export type ServerBrand = "dadscord" | "socalize";

const MessageUtils = BdApi.Webpack.getByKeys('sendMessage') as {
    sendMessage: (
        channelId: string,
        mesasge: { content: string; },
        _1: true,
        _2: {}
    ) => Promise<unknown>;
};

export const claimVoiceChannel = (id: string, brand: ServerBrand) => sendMessage(id, brand === "dadscord" ? '!voice-claim' : "!voice claim");
export const sendMessage = (id: string, content: string) => MessageUtils.sendMessage(
    id,
    { content: content },
    true,
    {}
);

export const getServerBrand = (channel: Channel) => {
    let serverBrand: ServerBrand | null = null;
    if(isDadscord(channel?.guild_id)) {
        serverBrand = 'dadscord';
    } else if(isSocalize(channel?.guild_id)) {
        serverBrand = 'socalize';
    }

    return serverBrand;
};