import { React } from '@lib/components';
import type { Cancel } from 'betterdiscord';
import DadscordAutoBans, { logger, NotificationEvents, saveSettings } from '..';
import { User } from '@lib/stores/UserStore';
const { Item } = BdApi.ContextMenu;


export default function PatchUserContext(): Cancel {
    logger.log('Patched UserContext');

    return BdApi.ContextMenu.patch('user-context', (res: React.ReactElement, props: { user: User; }) => {
        const isAutobanned = DadscordAutoBans.settings.autoBanUserIds.has(props.user.id);

        res.props.children.push(
            <Item
                label={isAutobanned ? 'Stop Autobanning' : 'Autoban'}
                id={`dadscord-vc-autoban-${ props.user.id }`}
                action={(() => {
                    logger.log(`${ isAutobanned ? 'Un autobanning' : 'Autobanning' }`, props.user.id);

                    if(isAutobanned) {
                        if((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.CONTEXT_MENU_REMOVED_FROM_AUTOBANS) === NotificationEvents.CONTEXT_MENU_REMOVED_FROM_AUTOBANS) {
                            BdApi.UI.showToast('Removed ' + props.user.username + ' from autobans.');
                        }

                        DadscordAutoBans.settings.autoBanUserIds.delete(props.user.id);
                    } else {
                        if((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.CONTEXT_MENU_ADDED_TO_AUTOBANS) === NotificationEvents.CONTEXT_MENU_ADDED_TO_AUTOBANS) {
                            BdApi.UI.showToast('Added ' + props.user.username + ' to autobans.');
                        }

                        DadscordAutoBans.settings.autoBanUserIds.set(props.user.id, {
                            timestamp: new Date(),
                            reason: null,
                        });

                    }

                    saveSettings();
                })}
            >
            </Item>
        );
    });
}