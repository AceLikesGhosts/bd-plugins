import HTTP from '@lib/modules/HTTP';
import AuthenticationStore from '@lib/stores/AuthenticationStore';
import { Message } from '@lib/stores/MessageStore';
import { logger } from '..';
import { Channel } from '@lib/stores/ChannelStore';

export const DADSCORD_GUILD_ID = '319560327719026709';
const DADSCORD_OWNERSHIP_PERMISSION_BITFIELD = 2150697984n;
export const isDadscord = (guildId: string) => guildId === DADSCORD_GUILD_ID;
export const ownsVoiceChat = (userId: string, permissionOverwrites: Channel['permissionOverwrites_']) => permissionOverwrites?.[userId]?.allow === DADSCORD_OWNERSHIP_PERMISSION_BITFIELD;

const ignoreInteractionNonces: Map<number, (interaction: any) => any> = new Map();
export const getIgnoreInteractionFromNonce = (nonce: number) => ignoreInteractionNonces.get(nonce);

const INTERACTION_TYPE = BdApi.Webpack.getByKeys("MESSAGE_COMPONENT", "MODAL_SUBMIT", { searchExports: true }) as {
    MESSAGE_COMPONENT: any;
    MODAL_SUBMIT: any;
};

const INTERACTIONS_URL = "/interactions";
const prebanButtonCustomId = (channelId: string) => `vc:${ channelId }:preban`;

export const DADSCORD_VC_BOT_ID = '1246440874955771904';

const snowflakeModule = BdApi.Webpack.getByKeys("fromTimestamp", "extractTimestamp", { searchExports: true }) as {
    fromTimestamp(date: number): any;
};

const voiceControllers = new Map<string, VoiceController>();
export const getVoiceController = (channelId: string) => voiceControllers.get(channelId);
export const newVoiceController = (m: Message) => {
    logger.log('new voice controller for message', m);
    const v = new VoiceController(m);
    voiceControllers.set(m.channel_id, v);
    return v;
};

export class VoiceController {
    private readonly message: Message;
    public constructor(message: Message) {
        this.message = message;
    }

    private prebanButtonInteraction(userId: string) {
        const nonce = snowflakeModule.fromTimestamp(Date.now());
        ignoreInteractionNonces.set(nonce, (interaction) => {
            ignoreInteractionNonces.delete(nonce);
            this.prebanModalInteraction.apply(this, [interaction, userId]);
        });

        return HTTP.post({
            url: INTERACTIONS_URL,
            body: {
                type: INTERACTION_TYPE.MESSAGE_COMPONENT,
                nonce: nonce,
                guild_id: DADSCORD_GUILD_ID,
                channel_id: this.message.channel_id,
                message_flags: this.message.flags,
                message_id: this.message.id,
                application_id: DADSCORD_VC_BOT_ID,
                session_id: AuthenticationStore.getSessionId(),
                data: {
                    component_type: 2,
                    custom_id: prebanButtonCustomId(this.message.channel_id),
                }
            },
            timeout: 3e3,
        });
    }

    private async prebanModalInteraction(interaction: any, userId: string) {
        const textInputCustomId = interaction.components?.[0]?.components?.[0]?.customId;
        return HTTP.post({
            url: INTERACTIONS_URL,
            body: {
                type: INTERACTION_TYPE.MODAL_SUBMIT,
                application_id: DADSCORD_VC_BOT_ID,
                channel_id: this.message.channel_id,
                guild_id: DADSCORD_GUILD_ID,
                data: {
                    id: interaction.id,
                    custom_id: interaction.customId,
                    components: [
                        {
                            type: 1,
                            components: [
                                {
                                    type: 4,
                                    custom_id: textInputCustomId,
                                    value: `${ userId }`
                                }
                            ]
                        }
                    ],
                    attachments: void 0,
                },
                session_id: AuthenticationStore.getSessionId(),
                nonce: snowflakeModule.fromTimestamp(Date.now()),
            },
            rejectWithError: !1,
            timeout: 3e3,
        });
    }

    public async ban(userId: string) {
        await this.prebanButtonInteraction(userId);
    }
}

// INTERACTION_MODAL_CREATE
// openInteractionModal