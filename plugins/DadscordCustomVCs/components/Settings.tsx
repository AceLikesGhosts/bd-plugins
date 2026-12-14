import { React } from '@lib/components';
import { SwitchInputProps } from 'betterdiscord';
import DadscordAutoBans, { DefaultSettings, NotificationEvents, saveSettings, TimestampComponent } from '..';
import { FilteredUsersList } from './FilteredUsersList';
import { NameFiltering } from './NameFiltering';
const { Text, SwitchInput, SettingItem } = BdApi.Components;

function Switch(args: SwitchInputProps & { title: string; note?: string; }) {
    return (
        <SettingItem inline id='kys-zere' note={args.note!} name={args.title}>
            <SwitchInput {...args} />
        </SettingItem>
    );
}

function toTitleCase(str: string): string {
    return str
        .split('_')
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(' ');
}


export function Settings({ Timestamp }: { Timestamp: TimestampComponent; }) {
    const [settings, setSettings] = React.useState<typeof DefaultSettings>({
        showVoiceOwnerIcon: DadscordAutoBans.settings.showVoiceOwnerIcon,
        autoClaimVoiceChat: DadscordAutoBans.settings.autoClaimVoiceChat,
        autoBanUserIds: DadscordAutoBans.settings.autoBanUserIds,
        nameFiltering: DadscordAutoBans.settings.nameFiltering,
        showNotificationsFor: DadscordAutoBans.settings.showNotificationsFor
    });

    React.useEffect(() => {
        DadscordAutoBans.settings = settings;
        saveSettings();
    }, [settings]);

    const handleSwitchChange = (key: keyof typeof DefaultSettings) => (value: boolean) => {
        setSettings(prevSettings => ({
            ...prevSettings,
            [key]: value
        }));
    };

    return <div>
        <Text style={{ marginBottom: '15px' }} strong size={Text.Sizes.SIZE_20} tag='h2'>
            NOTIFICATION SETTINGS
        </Text>

        {Object.entries(NotificationEvents).map(([name, eventMask]) => (
            <Switch
                id="kys-zere"
                key={name}
                title={toTitleCase(name)}
                value={(settings.showNotificationsFor & eventMask) !== 0}
                onChange={(enabled) => {
                    setSettings((previousSettings) => ({
                        ...previousSettings,
                        showNotificationsFor: enabled
                            ? previousSettings.showNotificationsFor | eventMask
                            : previousSettings.showNotificationsFor & ~eventMask,
                    }));
                }}
            />
        ))}

        <Text style={{ marginBottom: '15px' }} strong size={Text.Sizes.SIZE_20} tag='h2'>
            VOICE CHAT SETTINGS
        </Text>

        <Switch
            title='Autoclaim Voice Chat'
            note='Automatically claim the voice chat you are in when the original owner leaves.'
            id='autoclaim'
            value={settings.autoClaimVoiceChat}
            onChange={handleSwitchChange('autoClaimVoiceChat')}
        />

        <Switch
            title='Show Voice Authorized Icon'
            note='Show an icon next to who is authorized any custom voice chat.'
            id='show-voice-owner'
            value={settings.showVoiceOwnerIcon}
            onChange={handleSwitchChange('showVoiceOwnerIcon')}
        />

        <Text style={{ marginBottom: '15px' }} strong size={Text.Sizes.SIZE_20} tag='h2'>
            USER FILTERING
        </Text>

        <NameFiltering />
        <FilteredUsersList Timestamp={Timestamp} />
    </div>;
}