/* Local no-op stub for the WeeGoo WGSDK + AFG ad SDK (wgstub.js).
 * The Unity framework (random.js) calls window[preroll.config.loaderObjectName]
 * (log/ping/refetchAd/GameEvent/showRewardAd/registerGameControls/
 * registerRewardCallbacks/rewarded.initSlot) for ads/analytics. The real WGSDK
 * is a portal ad SDK (afg.wgplayer.com) that cannot be self-hosted (deploy gate
 * BLOCKs it). This stub makes every WGSDK call a harmless no-op so the game
 * runs fully offline with ads disabled; afg.adBreak is a no-op safety net
 * (all afg.adBreak calls in random.js are behind `if (false)` anyway). */
(function () {
  window.preroll = { config: { loaderObjectName: "wgSDK" } };
  window.wgSDK = {
    log: function () {},
    ping: function () {},
    refetchAd: function () {},
    GameEvent: function () {},
    showRewardAd: function () {},
    registerGameControls: function () {},
    registerRewardCallbacks: function () {},
    rewarded: { initSlot: function () {} }
  };
  window.afg = { adBreak: function () {}, onBeforeAd: function () {} };
})();
