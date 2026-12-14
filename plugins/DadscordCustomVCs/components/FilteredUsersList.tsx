import { React } from '@lib/components';
import Flex from '@lib/components/Flex';
import UserStore from '@lib/stores/UserStore';
import DadscordAutoBans, { AutoBanContext, saveSettings, TimestampComponent } from '..';
const { Text, SettingItem, TextInput, Button, ErrorBoundary } = BdApi.Components;

function FilteredUser({ id, context, removeUser, Timestamp }: { id: string, context: AutoBanContext; removeUser: (userId: string) => void; Timestamp: TimestampComponent; }) {
    const user = UserStore.getUser(id);
    const [reason, setReason] = React.useState<string | null>(context.reason);

    return <>
        <Flex direction={Flex.Direction.HORIZONTAL} align={Flex.Align.CENTER} style={{ gap: '12px' }}>
            <img
                src={user?.id ? `https://cdn.discordapp.com/avatars/${ user?.id }/${ user?.avatar }` : 'https://cdn.discordapp.com/embed/avatars/0.png'}
                height={'40px'}
                width={'40px'}
                style={{ borderRadius: '50%' }}
            />

            <div>
                <Text size={Text.Sizes.SIZE_16} tag='h4' strong>
                    {user?.username ?? 'Unknown Username'} {!!user?.globalName && `(${ user?.globalName })`}
                </Text>
                <Flex direction={Flex.Direction.HORIZONTAL}>
                    <Text size={Text.Sizes.SIZE_16} tag="span">
                        {id}
                    </Text>
                    <Timestamp timestamp={context.timestamp} />
                </Flex>
            </div>
        </Flex>

        <SettingItem id={`reason-${ user?.id }`} name="Reason" note="">
            <TextInput
                onChange={(e) => setReason(e)}
                value={reason ?? ''}
                placeholder="Enter a reason..."
            />
        </SettingItem>

        <Button onClick={() => removeUser(id)} color={Button.Colors.RED} style={{ marginTop: '8px' }}>
            Remove User
        </Button>
    </>;
}



export function FilteredUsersList({ Timestamp }: { Timestamp: TimestampComponent; }) {
    const [autoBanUserIds, setAutoBanUserIds] = React.useState(new Map(DadscordAutoBans.settings.autoBanUserIds));
    const [newUserId, setNewUserId] = React.useState('');
    const [newReason, setNewReason] = React.useState<string | null>('');

    const addUser = (userId: string, reason: string | null) => {
        if(!userId) return;

        const newUser = {
            timestamp: new Date(),
            reason
        };

        const updatedUserIds = new Map(autoBanUserIds);
        updatedUserIds.set(userId, newUser);
        setAutoBanUserIds(updatedUserIds);

        DadscordAutoBans.settings.autoBanUserIds = updatedUserIds;
        saveSettings();
    };

    const removeUser = (userId: string) => {
        const updatedUserIds = new Map(autoBanUserIds);
        updatedUserIds.delete(userId);
        setAutoBanUserIds(updatedUserIds);

        DadscordAutoBans.settings.autoBanUserIds = updatedUserIds;
        saveSettings();
    };

    return <ErrorBoundary>
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            padding: '20px',
            maxWidth: '500px',
            marginBottom: '20px'
        }}>
            <Text size={Text.Sizes.SIZE_16} tag='h3' strong>
                Add a New Autobanned User
            </Text>

            <TextInput
                value={newUserId}
                onChange={(e) => setNewUserId(e)}
                placeholder="Enter User ID"
            />

            <TextInput
                value={newReason ?? ''}
                onChange={(e) => setNewReason(e)}
                placeholder="Optional: Enter a Reason"
            />

            <Button
                onClick={() => addUser(newUserId, newReason)}
                color={Button.Colors.GREEN}
                style={{ padding: '10px' }}
            >
                Add User
            </Button>
        </div>

        <ul>
            {[...autoBanUserIds.entries()]
                .sort(([, contextA], [, contextB]) => new Date(contextA.timestamp).getTime() - new Date(contextB.timestamp).getTime())
                .map(([userId, context]) => (
                    <li style={{ marginBottom: "14px" }} key={userId}>
                        <FilteredUser
                            id={userId}
                            context={context}
                            removeUser={removeUser}
                            Timestamp={Timestamp}
                        />
                    </li>
                ))}
        </ul>
    </ErrorBoundary>;
}