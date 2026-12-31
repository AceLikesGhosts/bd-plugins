import { React } from '@lib/components';
import ChannelStore from '@lib/stores/ChannelStore';
import DadscordAutoBans, { meta } from '..';
import { ownsVoiceChat as dadscordOwnsVoiceChat } from '../servers/dadscord';
import { ownsVoiceChat as socalizeOwnsVoiceChat } from '../servers/socalize';

function CrownIcon(props: any) {
    return <svg width={"1em"} height={"1em"} viewBox={"0 0 24 24"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"} aria-hidden={"true"} focusable={"false"} {...props}>
        <path d={"M4 19H20M4 5V16H20V5L16 9L12 5L8 9L4 5Z"} stroke={"orange"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} />
    </svg>;
}


export async function PatchCallUser() {
    const classes = (await BdApi.Webpack.waitForModule(BdApi.Webpack.Filters.bySource('iconGroup_', 'icon_'))) as Record<string, string>;
    let iconGroupClass: string;
    let iconClass: string;
    for(const [_, value] of Object.entries(classes)) {
        if(value?.includes("iconGroup_")) {
            iconGroupClass = value;
        }

        if(value?.includes("icon_")) {
            iconClass = value;
        }
    }

    const mod = (await BdApi.Webpack.waitForModule(BdApi.Webpack.Filters.bySource('activity', 'disconnected', 'playstation', 'xbox'), { raw: true })).declarations;
    let modKey: string;
    for(const [key, value] of Object.entries(mod)) {
        if(value?.toString()?.includes('playstation')) {
            modKey = key;
        }
    }

    BdApi.Patcher.instead(meta.name, mod, modKey, (_, args, original) => {
        const ret = original(...args);

        if(!DadscordAutoBans.settings.showVoiceOwnerIcon) {
            return ret;
        }

        const channel = ChannelStore.getChannel(args[0].channelId);
        const uid = args[0].user.id;
        const overrides = channel?.permissionOverwrites_;

        if(!dadscordOwnsVoiceChat(uid, overrides) || !socalizeOwnsVoiceChat(uid, overrides)) {
            return ret;
        }

        const crown = (
            <div className={iconGroupClass}>
                <CrownIcon className={iconClass} />
            </div>
        );

        if(!ret) {
            return crown;
        }

        return React.cloneElement(ret, {
            children: React.createElement(
                React.Fragment,
                null,
                ret.props.children,
                crown
            )
        });
    });
}