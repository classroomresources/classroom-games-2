/* Local PokiSDK stub — self-hosted replacement for the Poki ad SDK.
   The original loader expects window.PokiSDK; this stub implements the same
   API surface with no network calls, no ads and no tracking, so the game
   runs fully offline on this site. */
(function () {
  function getParam(name) {
    var m = RegExp("[?&]" + name + "=([^&]*)").exec(window.location.search);
    return m && decodeURIComponent(m[1].replace(/\+/g, " "));
  }
  function noop() {}
  function resolved() { return Promise.resolve(); }
  function resolvedFalse() { return Promise.resolve(false); }
  window.PokiSDK = {
    init: resolved,
    initWithVideoHB: resolved,
    setDebug: noop,
    gameLoadingStart: noop,
    gameLoadingProgress: noop,
    gameLoadingFinished: noop,
    gameplayStart: noop,
    gameplayStop: noop,
    roundStart: noop,
    roundEnd: noop,
    muteAd: noop,
    happyTime: noop,
    setPlayerAge: noop,
    togglePlayerAdvertisingConsent: noop,
    logError: noop,
    sendHighscore: noop,
    setDebugTouchOverlayController: noop,
    customEvent: noop,
    commercialBreak: resolved,
    rewardedBreak: resolvedFalse,
    displayAd: noop,
    destroyAd: noop,
    getLeaderboard: resolved,
    getSharableURL: function () { return Promise.reject(new Error("not available")); },
    getURLParam: function (n) { return getParam("gd" + n) || getParam(n) || ""; },
    disableProgrammatic: noop
  };
})();
