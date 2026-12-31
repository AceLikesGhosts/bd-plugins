/**
* @name DadscordCustomVCs
* @description Set of tools to make Dadscord custom VCs better.
* @author ace.
* @source https://raw.githubusercontent.com/AceLikesGhosts/bd-plugins/master/dist/ADifferentSearch/ADifferentSearch.plugin.js
* @authorLink https://github.com/AceLikesGhosts/bd-plugins
* @version 2.2.0
* @authorId 327639826075484162
*/
    
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// plugins/DadscordCustomVCs/index.ts
var index_exports = {};
__export(index_exports, {
  DefaultSettings: () => DefaultSettings2,
  NotificationEvents: () => NotificationEvents,
  default: () => DadscordAutoBans,
  logger: () => logger,
  meta: () => config_default,
  saveSettings: () => saveSettings
});
module.exports = __toCommonJS(index_exports);

// lib/logger/index.ts
var DefaultColors = {
  PLUGIN_NAME: "color: purple; font-weight: bold;",
  PLUGIN_VERSION: "color: gray; font-size: 10px;"
};
function isError(err) {
  return err instanceof Error;
}
function getErrorMessage(error) {
  return `${error.name}: ${error.message}
At: ${error.stack}`;
}
var Logger = class {
  constructor(meta, colors = DefaultColors) {
    this._meta = meta;
    this._colors = colors;
  }
  print(type, message, ...data) {
    console[type](
      `%c[${this._meta.name}]%c(v${this._meta.version})`,
      this._colors.PLUGIN_NAME,
      this._colors.PLUGIN_VERSION,
      message,
      ...data
    );
  }
  debug(message, ...data) {
    return this.print("debug", message, ...data);
  }
  log(message, ...data) {
    return this.info(message, ...data);
  }
  info(message, ...data) {
    return this.print("log", isError(message) ? getErrorMessage(message) : message, ...data);
  }
  warn(message, ...data) {
    return this.print("warn", isError(message) ? getErrorMessage(message) : message, ...data);
  }
  error(message, ...data) {
    return this.critical(message, ...data);
  }
  critical(message, ...data) {
    return this.print("error", isError(message) ? getErrorMessage(message) : message, ...data);
  }
};

// lib/modules/Dispatcher.ts
var Dispatcher_default = /* @__PURE__ */ BdApi.Webpack.getByKeys("dispatch", "subscribe", "register", { searchExports: true });

// lib/components/index.ts
var React = BdApi.React;
var ReactDom = BdApi.ReactDOM || /* @__PURE__ */ BdApi.Webpack.getByKeys("createRoot");

// lib/components/Flex.tsx
var Flex_default = /* @__PURE__ */ BdApi.Webpack.getByKeys("Child", "Justify");

// lib/stores/UserStore.ts
var UserStore_default = /* @__PURE__ */ BdApi.Webpack.getStore("UserStore");

// plugins/DadscordCustomVCs/components/FilteredUsersList.tsx
var { Text, SettingItem, TextInput, Button, ErrorBoundary } = BdApi.Components;
function FilteredUser({ id, context, removeUser, Timestamp }) {
  const user = UserStore_default.getUser(id);
  const [reason, setReason] = React.useState(context.reason);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Flex_default, { direction: Flex_default.Direction.HORIZONTAL, align: Flex_default.Align.CENTER, style: { gap: "12px" } }, /* @__PURE__ */ React.createElement(
    "img",
    {
      src: user?.id ? `https://cdn.discordapp.com/avatars/${user?.id}/${user?.avatar}` : "https://cdn.discordapp.com/embed/avatars/0.png",
      height: "40px",
      width: "40px",
      style: { borderRadius: "50%" }
    }
  ), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Text, { size: Text.Sizes.SIZE_16, tag: "h4", strong: true }, user?.username ?? "Unknown Username", " ", !!user?.globalName && `(${user?.globalName})`), /* @__PURE__ */ React.createElement(Flex_default, { direction: Flex_default.Direction.HORIZONTAL }, /* @__PURE__ */ React.createElement(Text, { size: Text.Sizes.SIZE_16, tag: "span" }, id), /* @__PURE__ */ React.createElement(Timestamp, { timestamp: context.timestamp })))), /* @__PURE__ */ React.createElement(SettingItem, { id: `reason-${user?.id}`, name: "Reason", note: "" }, /* @__PURE__ */ React.createElement(
    TextInput,
    {
      onChange: (e) => setReason(e),
      value: reason ?? "",
      placeholder: "Enter a reason..."
    }
  )), /* @__PURE__ */ React.createElement(Button, { onClick: () => removeUser(id), color: Button.Colors.RED, style: { marginTop: "8px" } }, "Remove User"));
}
function FilteredUsersList({ Timestamp }) {
  const [autoBanUserIds, setAutoBanUserIds] = React.useState(new Map(DadscordAutoBans.settings.autoBanUserIds));
  const [newUserId, setNewUserId] = React.useState("");
  const [newReason, setNewReason] = React.useState("");
  const addUser = (userId, reason) => {
    if (!userId) return;
    const newUser = {
      timestamp: /* @__PURE__ */ new Date(),
      reason
    };
    const updatedUserIds = new Map(autoBanUserIds);
    updatedUserIds.set(userId, newUser);
    setAutoBanUserIds(updatedUserIds);
    DadscordAutoBans.settings.autoBanUserIds = updatedUserIds;
    saveSettings();
  };
  const removeUser = (userId) => {
    const updatedUserIds = new Map(autoBanUserIds);
    updatedUserIds.delete(userId);
    setAutoBanUserIds(updatedUserIds);
    DadscordAutoBans.settings.autoBanUserIds = updatedUserIds;
    saveSettings();
  };
  return /* @__PURE__ */ React.createElement(ErrorBoundary, null, /* @__PURE__ */ React.createElement("div", { style: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    padding: "20px",
    maxWidth: "500px",
    marginBottom: "20px"
  } }, /* @__PURE__ */ React.createElement(Text, { size: Text.Sizes.SIZE_16, tag: "h3", strong: true }, "Add a New Autobanned User"), /* @__PURE__ */ React.createElement(
    TextInput,
    {
      value: newUserId,
      onChange: (e) => setNewUserId(e),
      placeholder: "Enter User ID"
    }
  ), /* @__PURE__ */ React.createElement(
    TextInput,
    {
      value: newReason ?? "",
      onChange: (e) => setNewReason(e),
      placeholder: "Optional: Enter a Reason"
    }
  ), /* @__PURE__ */ React.createElement(
    Button,
    {
      onClick: () => addUser(newUserId, newReason),
      color: Button.Colors.GREEN,
      style: { padding: "10px" }
    },
    "Add User"
  )), /* @__PURE__ */ React.createElement("ul", null, [...autoBanUserIds.entries()].sort(([, contextA], [, contextB]) => new Date(contextA.timestamp).getTime() - new Date(contextB.timestamp).getTime()).map(([userId, context]) => /* @__PURE__ */ React.createElement("li", { style: { marginBottom: "14px" }, key: userId }, /* @__PURE__ */ React.createElement(
    FilteredUser,
    {
      id: userId,
      context,
      removeUser,
      Timestamp
    }
  )))));
}

// plugins/DadscordCustomVCs/components/NameFiltering.tsx
var { Text: Text2, TextInput: TextInput2, Button: Button2 } = BdApi.Components;
function NameFilterItem({
  filter,
  onRemoveFilter
}) {
  return /* @__PURE__ */ React.createElement("li", { style: {
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    maxWidth: "500px"
  } }, /* @__PURE__ */ React.createElement(Flex_default, { direction: Flex_default.Direction.HORIZONTAL, align: Flex_default.Align.CENTER, style: { gap: "12px" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Text2, { size: Text2.Sizes.SIZE_16, tag: "h4", strong: true }, filter))), /* @__PURE__ */ React.createElement(Button2, { onClick: () => onRemoveFilter(filter), color: Button2.Colors.RED, style: { marginTop: "8px" } }, "Remove Filter"));
}
function NameFiltering() {
  const [nameFilters, setNameFilters] = React.useState(new Set(DadscordAutoBans.settings.nameFiltering));
  const [newFilter, setNewFilter] = React.useState("");
  const addFilter = (filter) => {
    if (!filter) return;
    const updatedFilters = new Set(nameFilters);
    updatedFilters.add(filter);
    setNameFilters(updatedFilters);
    DadscordAutoBans.settings.nameFiltering = updatedFilters;
    saveSettings();
  };
  const removeFilter = (filter) => {
    const updatedFilters = new Set(nameFilters);
    updatedFilters.delete(filter);
    setNameFilters(updatedFilters);
    DadscordAutoBans.settings.nameFiltering = updatedFilters;
    saveSettings();
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    padding: "20px",
    maxWidth: "500px",
    marginBottom: "20px"
  } }, /* @__PURE__ */ React.createElement(Text2, { size: Text2.Sizes.SIZE_16, tag: "h3", strong: true }, "Add a New Name Filter"), /* @__PURE__ */ React.createElement(
    TextInput2,
    {
      value: newFilter,
      onChange: (e) => setNewFilter(e),
      placeholder: "Enter a name or regex filter"
    }
  ), /* @__PURE__ */ React.createElement(
    Button2,
    {
      onClick: () => addFilter(newFilter),
      color: Button2.Colors.GREEN,
      style: { padding: "10px" }
    },
    "Add Filter"
  )), /* @__PURE__ */ React.createElement("ul", { style: { display: "flex", flexDirection: "column", gap: "10px" } }, Array.from(nameFilters).map((filter) => /* @__PURE__ */ React.createElement(
    NameFilterItem,
    {
      key: filter,
      filter,
      onRemoveFilter: removeFilter
    }
  ))));
}

// plugins/DadscordCustomVCs/components/Settings.tsx
var { Text: Text3, SwitchInput, SettingItem: SettingItem2 } = BdApi.Components;
function Switch(args) {
  return /* @__PURE__ */ React.createElement(SettingItem2, { inline: true, id: "kys-zere", note: args.note, name: args.title }, /* @__PURE__ */ React.createElement(SwitchInput, { ...args }));
}
function toTitleCase(str) {
  return str.split("_").map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(" ");
}
function Settings({ Timestamp }) {
  const [settings, setSettings] = React.useState({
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
  const handleSwitchChange = (key) => (value) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      [key]: value
    }));
  };
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Text3, { style: { marginBottom: "15px" }, strong: true, size: Text3.Sizes.SIZE_20, tag: "h2" }, "NOTIFICATION SETTINGS"), Object.entries(NotificationEvents).map(([name, eventMask]) => /* @__PURE__ */ React.createElement(
    Switch,
    {
      id: "kys-zere",
      key: name,
      title: toTitleCase(name),
      value: (settings.showNotificationsFor & eventMask) !== 0,
      onChange: (enabled) => {
        setSettings((previousSettings) => ({
          ...previousSettings,
          showNotificationsFor: enabled ? previousSettings.showNotificationsFor | eventMask : previousSettings.showNotificationsFor & ~eventMask
        }));
      }
    }
  )), /* @__PURE__ */ React.createElement(Text3, { style: { marginBottom: "15px" }, strong: true, size: Text3.Sizes.SIZE_20, tag: "h2" }, "VOICE CHAT SETTINGS"), /* @__PURE__ */ React.createElement(
    Switch,
    {
      title: "Autoclaim Voice Chat",
      note: "Automatically claim the voice chat you are in when the original owner leaves.",
      id: "autoclaim",
      value: settings.autoClaimVoiceChat,
      onChange: handleSwitchChange("autoClaimVoiceChat")
    }
  ), /* @__PURE__ */ React.createElement(
    Switch,
    {
      title: "Show Voice Authorized Icon",
      note: "Show an icon next to who is authorized any custom voice chat.",
      id: "show-voice-owner",
      value: settings.showVoiceOwnerIcon,
      onChange: handleSwitchChange("showVoiceOwnerIcon")
    }
  ), /* @__PURE__ */ React.createElement(Text3, { style: { marginBottom: "15px" }, strong: true, size: Text3.Sizes.SIZE_20, tag: "h2" }, "USER FILTERING"), /* @__PURE__ */ React.createElement(NameFiltering, null), /* @__PURE__ */ React.createElement(FilteredUsersList, { Timestamp }));
}

// plugins/DadscordCustomVCs/config.json
var config_default = {
  $schema: "../../config_schema.jsonc",
  name: "DadscordCustomVCs",
  description: "Set of tools to make Dadscord custom VCs better.",
  author: "ace.",
  source: "https://raw.githubusercontent.com/AceLikesGhosts/bd-plugins/master/dist/ADifferentSearch/ADifferentSearch.plugin.js",
  authorLink: "https://github.com/AceLikesGhosts/bd-plugins",
  version: "2.2.0",
  authorId: "327639826075484162"
};

// lib/stores/ChannelStore.ts
var ChannelStore_default = BdApi.Webpack.getStore("ChannelStore");

// lib/stores/VoiceStateStore.ts
var VoiceStateStore_default = BdApi.Webpack.getByKeys("getVoiceStateForUser");

// lib/modules/HTTP.ts
var HTTP_default = BdApi.Webpack.getModule(BdApi.Webpack.Filters.bySource("cleanupRequestEntry: rate limit for"), {
  map: {
    rest: (m) => m?.del && m?.get
  }
}).rest;

// lib/stores/AuthenticationStore.ts
var AuthenticationStore_default = /* @__PURE__ */ BdApi.Webpack.getStore("AuthenticationStore");

// plugins/DadscordCustomVCs/servers/dadscord.ts
var DADSCORD_GUILD_ID = "319560327719026709";
var DADSCORD_OWNERSHIP_PERMISSION_BITFIELD = 2150697984n;
var isDadscord = (guildId) => guildId === DADSCORD_GUILD_ID;
var ownsVoiceChat = (userId, permissionOverwrites) => permissionOverwrites?.[userId]?.allow === DADSCORD_OWNERSHIP_PERMISSION_BITFIELD;
var ignoreInteractionNonces = /* @__PURE__ */ new Map();
var getIgnoreInteractionFromNonce = (nonce) => ignoreInteractionNonces.get(nonce);
var INTERACTION_TYPE = BdApi.Webpack.getByKeys("MESSAGE_COMPONENT", "MODAL_SUBMIT", { searchExports: true });
var INTERACTIONS_URL = "/interactions";
var prebanButtonCustomId = (channelId) => `vc:${channelId}:preban`;
var DADSCORD_VC_BOT_ID = "1246440874955771904";
var snowflakeModule = BdApi.Webpack.getByKeys("fromTimestamp", "extractTimestamp", { searchExports: true });
var voiceControllers = /* @__PURE__ */ new Map();
var getVoiceController = (channelId) => voiceControllers.get(channelId);
var newVoiceController = (m) => {
  logger.log("new voice controller for message", m);
  const v = new VoiceController(m);
  voiceControllers.set(m.channel_id, v);
  return v;
};
var VoiceController = class {
  constructor(message) {
    this.message = message;
  }
  prebanButtonInteraction(userId) {
    const nonce = snowflakeModule.fromTimestamp(Date.now());
    ignoreInteractionNonces.set(nonce, (interaction) => {
      ignoreInteractionNonces.delete(nonce);
      this.prebanModalInteraction.apply(this, [interaction, userId]);
    });
    return HTTP_default.post({
      url: INTERACTIONS_URL,
      body: {
        type: INTERACTION_TYPE.MESSAGE_COMPONENT,
        nonce,
        guild_id: DADSCORD_GUILD_ID,
        channel_id: this.message.channel_id,
        message_flags: this.message.flags,
        message_id: this.message.id,
        application_id: DADSCORD_VC_BOT_ID,
        session_id: AuthenticationStore_default.getSessionId(),
        data: {
          component_type: 2,
          custom_id: prebanButtonCustomId(this.message.channel_id)
        }
      },
      timeout: 3e3
    });
  }
  async prebanModalInteraction(interaction, userId) {
    const textInputCustomId = interaction.components?.[0]?.components?.[0]?.customId;
    return HTTP_default.post({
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
                  value: `${userId}`
                }
              ]
            }
          ],
          attachments: void 0
        },
        session_id: AuthenticationStore_default.getSessionId(),
        nonce: snowflakeModule.fromTimestamp(Date.now())
      },
      rejectWithError: false,
      timeout: 3e3
    });
  }
  async ban(userId) {
    await this.prebanButtonInteraction(userId);
  }
};

// plugins/DadscordCustomVCs/events/messageCreate.ts
var onMessageCreate = (e) => {
  if (e.guildId === void 0) return;
  if (!isDadscord(e.guildId)) return;
  if (!VoiceStateStore_default.isInChannel(e.channelId)) return;
  const channel = ChannelStore_default.getChannel(e.channelId);
  const authorId = e.message.author.id;
  const weOwnVC = ownsVoiceChat(
    UserStore_default.getCurrentUser().id,
    channel.permissionOverwrites_
  );
  if (!weOwnVC) {
    return;
  }
  logger.log("got message with contents", e.message.content);
  if (e.message.author.bot && authorId === DADSCORD_VC_BOT_ID && e.message.components[1] !== void 0 && e.message.components[1]?.components[0]?.content?.includes("VC Controller")) {
    handleSettingBotControllerMessage(e);
    return;
  }
};
function handleSettingBotControllerMessage(e) {
  if ((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.NEW_VOICE_CONTROLLER) === NotificationEvents.NEW_VOICE_CONTROLLER) {
    BdApi.UI.showToast("New Voice Controller", { type: "success" });
  }
  newVoiceController(e.message);
}

// lib/stores/GuildMemberStore.ts
var GuildMemberStore_default = BdApi.Webpack.getStore("GuildMemberStore");

// plugins/DadscordCustomVCs/servers/socalize.ts
var SOCALIZE_GUILD_ID = "319560327719026709";
var SOCALIZE_OWNERSHIP_PERMISSION_BITFIELD = 1049600n;
var isSocalize = (guildId) => guildId === SOCALIZE_GUILD_ID;
var ownsVoiceChat2 = (userId, permissionOverwrites) => permissionOverwrites?.[userId]?.allow === SOCALIZE_OWNERSHIP_PERMISSION_BITFIELD;

// plugins/DadscordCustomVCs/servers/index.ts
var MessageUtils = BdApi.Webpack.getByKeys("sendMessage");
var claimVoiceChannel = (id, brand) => sendMessage(id, brand === "dadscord" ? "!voice-claim" : "!voice claim");
var sendMessage = (id, content) => MessageUtils.sendMessage(
  id,
  { content },
  true,
  {}
);
var getServerBrand = (channel) => {
  let serverBrand = null;
  if (isDadscord(channel?.guild_id)) {
    serverBrand = "dadscord";
  } else if (isSocalize(channel?.guild_id)) {
    serverBrand = "socalize";
  }
  return serverBrand;
};

// plugins/DadscordCustomVCs/events/voiceStateUpdate.ts
function onVoiceStateUpdate(event) {
  if (event.type !== "VOICE_STATE_UPDATES") return;
  for (const voiceState of event.voiceStates) {
    handleVoiceStateUpdate(voiceState);
  }
}
function handleVoiceStateUpdate(vs) {
  const ourId = UserStore_default.getCurrentUser().id;
  if (ourId === vs.userId) return;
  if (vs.channelId === null) {
    if (!DadscordAutoBans.settings.autoClaimVoiceChat) return;
    const oldChannel = ChannelStore_default.getChannel(vs.oldChannelId);
    if (!oldChannel) return;
    const serverBrand = getServerBrand(oldChannel);
    if (serverBrand === null) return;
    if (!VoiceStateStore_default.isInChannel(vs.oldChannelId)) return;
    if (serverBrand === "dadscord") {
      if (!ownsVoiceChat(vs.userId, oldChannel.permissionOverwrites_)) return;
    } else {
      if (!ownsVoiceChat2(vs.userId, oldChannel.permissionOverwrites_)) return;
    }
    logger.log("claiming voice channel", vs.oldChannelId, oldChannel.name, "from user", vs.userId);
    claimVoiceChannel(vs.oldChannelId, serverBrand);
    if ((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.VOICE_AUTOCLAIM) === NotificationEvents.VOICE_AUTOCLAIM) {
      BdApi.UI.showToast("Automatically claimed voice chat.", { type: "success" });
    }
  }
  if (vs.channelId !== null) {
    if (!VoiceStateStore_default.isInChannel(vs.channelId)) return;
    const channel = ChannelStore_default.getChannel(vs.channelId);
    if (isDadscord(channel?.guild_id)) {
      if (!ownsVoiceChat(ourId, channel?.permissionOverwrites_)) return;
      if (ownsVoiceChat(vs.userId, channel?.permissionOverwrites_)) return;
    } else if (isSocalize(channel?.guild_id)) {
      if (!ownsVoiceChat2(ourId, channel?.permissionOverwrites_)) return;
      if (ownsVoiceChat2(vs.userId, channel?.permissionOverwrites_)) return;
    }
    const isAutobannedFromUserId = DadscordAutoBans.settings.autoBanUserIds.has(vs.userId);
    let isFilteredName = false;
    const user = UserStore_default.getUser(vs.userId);
    if (!isAutobannedFromUserId) {
      const guildMember = GuildMemberStore_default.getMember(channel.guild_id, vs.userId);
      const usernames = [
        user.username,
        user.globalName,
        guildMember?.nick
      ];
      for (const filterName of DadscordAutoBans.settings.nameFiltering) {
        let regex = null;
        if (filterName.startsWith("/") && filterName.endsWith("/")) {
          logger.log("debug: making regex");
          try {
            regex = new RegExp(filterName.slice(1, -1));
          } catch (e) {
            logger.error("Invalid regex in name filtering:", filterName);
            continue;
          }
        }
        for (const username of usernames) {
          if (!username) continue;
          logger.log("debug: looking at " + username + " | filter | " + filterName);
          if (regex) {
            if (regex.test(username)) {
              logger.log("debug: regex matched");
              isFilteredName = true;
              break;
            }
          } else {
            if (username.toLowerCase().includes(filterName.toLowerCase())) {
              logger.log("debug: str includes match");
              isFilteredName = true;
              break;
            }
          }
        }
        logger.log("debug: break end");
        if (isFilteredName) break;
      }
    }
    if (!isFilteredName && !isAutobannedFromUserId) return;
    const serverBrand = getServerBrand(channel);
    if (serverBrand === null) return;
    switch (serverBrand) {
      case "dadscord": {
        const vc = getVoiceController(vs.channelId);
        if (!vc) {
          if ((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.FAILED_TO_FIND_VOICE_CONTROLLER) === NotificationEvents.FAILED_TO_FIND_VOICE_CONTROLLER) {
            BdApi.UI.showToast("Failed to find voice controller to autoban.", { type: "error" });
          }
          return;
        }
        vc.ban(vs.userId);
        if (isFilteredName && (DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.AUTOBAN_NAME_FILTERING_SUCCESS) === NotificationEvents.AUTOBAN_NAME_FILTERING_SUCCESS) {
          BdApi.UI.showToast(`Autobanned ${user.username} due to name`, { type: "success" });
          return;
        }
        if (isAutobannedFromUserId && (DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.AUTOBAN_ID_BLACKLIST_SUCCESS) === NotificationEvents.AUTOBAN_ID_BLACKLIST_SUCCESS) {
          BdApi.UI.showToast(`Autobanned ${user.username} due to user id`, { type: "success" });
        }
        break;
      }
      case "socalize": {
        sendMessage(channel.id, "!voice ban " + user.id);
        if (isFilteredName && (DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.AUTOBAN_NAME_FILTERING_SUCCESS) === NotificationEvents.AUTOBAN_NAME_FILTERING_SUCCESS) {
          BdApi.UI.showToast(`Autobanned ${user.username} due to name`, { type: "success" });
          return;
        }
        if (isAutobannedFromUserId && (DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.AUTOBAN_ID_BLACKLIST_SUCCESS) === NotificationEvents.AUTOBAN_ID_BLACKLIST_SUCCESS) {
          BdApi.UI.showToast(`Autobanned ${user.username} due to user id`, { type: "success" });
        }
        break;
      }
      default: {
        throw "bad case";
      }
    }
  }
}

// plugins/DadscordCustomVCs/patches/PatchCallUser.tsx
function CrownIcon(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", focusable: "false", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M4 19H20M4 5V16H20V5L16 9L12 5L8 9L4 5Z", stroke: "orange", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }));
}
async function PatchCallUser() {
  const classes = await BdApi.Webpack.waitForModule(BdApi.Webpack.Filters.bySource("iconGroup_", "icon_"));
  let iconGroupClass;
  let iconClass;
  for (const [_, value] of Object.entries(classes)) {
    if (value?.includes("iconGroup_")) {
      iconGroupClass = value;
    }
    if (value?.includes("icon_")) {
      iconClass = value;
    }
  }
  const mod = (await BdApi.Webpack.waitForModule(BdApi.Webpack.Filters.bySource("activity", "disconnected", "playstation", "xbox"), { raw: true })).declarations;
  let modKey;
  for (const [key, value] of Object.entries(mod)) {
    if (value?.toString()?.includes("playstation")) {
      modKey = key;
    }
  }
  BdApi.Patcher.instead(config_default.name, mod, modKey, (_, args, original) => {
    const ret = original(...args);
    if (!DadscordAutoBans.settings.showVoiceOwnerIcon) {
      return ret;
    }
    const channel = ChannelStore_default.getChannel(args[0].channelId);
    const uid = args[0].user.id;
    const overrides = channel?.permissionOverwrites_;
    if (!ownsVoiceChat(uid, overrides) || !ownsVoiceChat2(uid, overrides)) {
      return ret;
    }
    const crown = /* @__PURE__ */ React.createElement("div", { className: iconGroupClass }, /* @__PURE__ */ React.createElement(CrownIcon, { className: iconClass }));
    if (!ret) {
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

// plugins/DadscordCustomVCs/patches/PatchInteractionModalCreate.ts
function PatchInteractionModalCreate(data) {
  if (data.type !== "INTERACTION_MODAL_CREATE") {
    return;
  }
  const cb = getIgnoreInteractionFromNonce(data.nonce);
  if (cb) {
    cb(data);
    return true;
  }
}

// plugins/DadscordCustomVCs/patches/PatchUserContext.tsx
var { Item } = BdApi.ContextMenu;
function PatchUserContext() {
  logger.log("Patched UserContext");
  return BdApi.ContextMenu.patch("user-context", (res, props) => {
    const isAutobanned = DadscordAutoBans.settings.autoBanUserIds.has(props.user.id);
    res.props.children.push(
      /* @__PURE__ */ React.createElement(
        Item,
        {
          label: isAutobanned ? "Stop Autobanning" : "Autoban",
          id: `dadscord-vc-autoban-${props.user.id}`,
          action: () => {
            logger.log(`${isAutobanned ? "Un autobanning" : "Autobanning"}`, props.user.id);
            if (isAutobanned) {
              if ((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.CONTEXT_MENU_REMOVED_FROM_AUTOBANS) === NotificationEvents.CONTEXT_MENU_REMOVED_FROM_AUTOBANS) {
                BdApi.UI.showToast("Removed " + props.user.username + " from autobans.");
              }
              DadscordAutoBans.settings.autoBanUserIds.delete(props.user.id);
            } else {
              if ((DadscordAutoBans.settings.showNotificationsFor & NotificationEvents.CONTEXT_MENU_ADDED_TO_AUTOBANS) === NotificationEvents.CONTEXT_MENU_ADDED_TO_AUTOBANS) {
                BdApi.UI.showToast("Added " + props.user.username + " to autobans.");
              }
              DadscordAutoBans.settings.autoBanUserIds.set(props.user.id, {
                timestamp: /* @__PURE__ */ new Date(),
                reason: null
              });
            }
            saveSettings();
          }
        }
      )
    );
  });
}

// plugins/DadscordCustomVCs/index.ts
var NotificationEvents = {
  VOICE_AUTOCLAIM: 1 << 1,
  NEW_VOICE_CONTROLLER: 1 << 2,
  FAILED_TO_FIND_VOICE_CONTROLLER: 1 << 3,
  AUTOBAN_NAME_FILTERING_SUCCESS: 1 << 4,
  AUTOBAN_ID_BLACKLIST_SUCCESS: 1 << 5,
  CONTEXT_MENU_ADDED_TO_AUTOBANS: 1 << 6,
  CONTEXT_MENU_REMOVED_FROM_AUTOBANS: 1 << 7
};
var DefaultSettings2 = {
  showVoiceOwnerIcon: true,
  autoClaimVoiceChat: true,
  autoBanUserIds: /* @__PURE__ */ new Map(),
  // regex based name filtering
  // /thing/ = regex
  // thing = string contains
  nameFiltering: /* @__PURE__ */ new Set(),
  // list of places to show notifications for
  showNotificationsFor: 254
};
var timestampComponent;
var logger = new Logger(config_default);
var DadscordAutoBans = class _DadscordAutoBans {
  static {
    this.settings = DefaultSettings2;
  }
  async start() {
    logger.log("loading settings");
    const loadedSettings = BdApi.Data.load(config_default.name, "settings") ?? {};
    _DadscordAutoBans.settings = {
      ...DefaultSettings2,
      ...loadedSettings,
      autoBanUserIds: new Map(
        Object.entries(loadedSettings.autoBanUserIds ?? {}).map(
          ([id, ctx]) => [
            id,
            { ...ctx, timestamp: new Date(ctx.timestamp) }
          ]
        )
      ),
      nameFiltering: new Set(loadedSettings.nameFiltering ?? [])
    };
    _DadscordAutoBans.settings.autoBanUserIds.set("1462469900764446905", { reason: "", timestamp: /* @__PURE__ */ new Date(0) });
    _DadscordAutoBans.settings.autoBanUserIds.set("1418532324886183946", { reason: "", timestamp: /* @__PURE__ */ new Date(0) });
    _DadscordAutoBans.userContextCancel = PatchUserContext();
    PatchCallUser();
    Dispatcher_default._interceptors.push(PatchInteractionModalCreate);
    Dispatcher_default.subscribe("MESSAGE_CREATE", onMessageCreate);
    Dispatcher_default.subscribe("VOICE_STATE_UPDATES", onVoiceStateUpdate);
    timestampComponent = await BdApi.Webpack.waitForModule(BdApi.Webpack.Filters.byStrings("timestampFormat", "timestamp"), { searchExports: true });
  }
  stop() {
    logger.log("saving settings");
    saveSettings();
    BdApi.Patcher.unpatchAll(config_default.name);
    _DadscordAutoBans.userContextCancel();
    Dispatcher_default._interceptors.splice(Dispatcher_default._interceptors.indexOf(PatchInteractionModalCreate), 1);
    Dispatcher_default.unsubscribe("MESSAGE_CREATE", onMessageCreate);
    Dispatcher_default.unsubscribe("VOICE_STATE_UPDATES", onVoiceStateUpdate);
  }
  getSettingsPanel() {
    return () => {
      return Settings({ Timestamp: timestampComponent });
    };
  }
};
var saveSettings = () => {
  BdApi.Data.save(config_default.name, "settings", {
    ...DadscordAutoBans.settings,
    autoBanUserIds: Object.fromEntries(DadscordAutoBans.settings.autoBanUserIds),
    nameFiltering: [...DadscordAutoBans.settings.nameFiltering]
  });
};
