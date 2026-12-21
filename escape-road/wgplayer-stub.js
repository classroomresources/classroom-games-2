/* Local stand-in for the wgplayer dev scripts (wgAds.js + wgAds.iframe.conf.js).
 * Loaded only if the WGSDK production object is ever absent; defines the afg
 * global as no-ops so ad calls complete instantly with no network. */
window.afg = window.afg || { adBreak: function () {}, onBeforeAd: function () {} };
