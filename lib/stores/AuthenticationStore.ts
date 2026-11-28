interface AuthenticationStore {
    getSessionId(): string;
}

export default /** @__PURE__ */ BdApi.Webpack.getStore('AuthenticationStore') as AuthenticationStore;