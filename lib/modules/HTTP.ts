export default /* @__PURE__ */ (BdApi.Webpack.getModule(BdApi.Webpack.Filters.bySource('cleanupRequestEntry: rate limit for'), {
    map: {
        rest: m => m?.del && m?.get
    }
}) as {
    rest: {
        post: (args: any) => Promise<any>;
    };
}).rest;