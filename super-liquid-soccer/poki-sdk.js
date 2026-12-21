/* Local no-op stub for the Poki SDK. The original page loaded the Poki SDK
   from an external host; this game is self-hosted, so all SDK calls are
   stubbed to no-ops (no ads, no tracking, no external requests). */
window.PokiSDK = {
  init: function () { return Promise.resolve(); },
  setDebug: function () {},
  gameLoadingStart: function () {},
  gameLoadingFinished: function () {},
  gameLoadingProgress: function () {},
  gameplayStart: function () {},
  gameplayStop: function () {},
  commercialBreak: function () { return Promise.resolve(false); },
  rewardedBreak: function () { return Promise.resolve(false); },
  displayAd: function () { return Promise.resolve(); },
  destroyAd: function () {},
  customEvent: function () {},
  happyTime: function () {},
  gameInteractive: function () {},
  isAdBlocked: function () { return Promise.resolve(true); },
  shareableURL: function () { return Promise.resolve(window.location.href); },
  getURLParam: function () { return null; }
};
