import { Channel } from '@lib/stores/ChannelStore';

export const SOCALIZE_GUILD_ID = '319560327719026709';
const SOCALIZE_OWNERSHIP_PERMISSION_BITFIELD = 1049600n;
export const isSocalize = (guildId: string) => guildId === SOCALIZE_GUILD_ID;
export const ownsVoiceChat = (userId: string, permissionOverwrites: Channel['permissionOverwrites_']) => permissionOverwrites?.[userId]?.allow === SOCALIZE_OWNERSHIP_PERMISSION_BITFIELD;
