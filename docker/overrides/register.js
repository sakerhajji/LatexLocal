var pug = require("pug-runtime");function template(locals) {var pug_html = "", pug_mixins = {}, pug_interp;;
    var locals_for_with = (locals || {});

    (function (Date, ExposedSettings, Object, String, aiBlocked, buildBaseAssetPath, buildCssPath, buildImgPath, buildJsPath, canDisplayAdminMenu, canDisplayAdminRedirect, canDisplayProjectUrlLookup, canDisplayScriptLogMenu, canDisplaySplitTestMenu, canDisplaySurveyMenu, canRedirectToAdminDomain, csrfToken, currentLngCode, currentUrl, currentUrlWithQueryParams, customerIoEnabled, deferScripts, dictionariesRoot, enableUpgradeButton, entrypoint, entrypointScripts, entrypointStyles, fixedSizeDocument, getLoggedInUserId, getSessionAnalyticsId, getSessionUser, getUserEmail, hasAdminAccess, hasAdminCapability, hasAiAssist, hasCustomLeftNav, hasFeature, hideFatFooter, isManagedAccount, lastActive, mathJaxPath, metadata, moduleIncludes, nav, newTemplateData, primaryOccupation, projectDashboardReact, role, scriptNonce, settings, sharedProjectData, showLanguagePicker, showThinFooter, signUpDate, splitTestInfo, splitTestVariants, subjectArea, suppressAnalytics, suppressFooter, suppressNavContentLinks, suppressNavbar, suppressNavbarRight, suppressPugCookieBanner, suppressRelAlternateLinks, suppressSkipToContent, title, translate, usedLatex, user, userRestrictions, usersBestSubscription, websiteRedesignOverride) {
      pug_mixins["material-symbol"] = pug_interp = function(icon, extraClass = null){
var block = (this && this.block), attributes = (this && this.attributes) || {};
extraClass = extraClass ? ' ' + extraClass : ''
pug_html = pug_html + "\u003Cspan" + (pug.attrs(pug.merge([{"class": pug.classes(['material-symbols' + extraClass], [true]),"aria-hidden": "true","translate": "no"},attributes]), true)) + "\u003E" + (pug.escape(null == (pug_interp = icon) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
};


















pug_mixins["formMessagesNewStyle"] = pug_interp = function(extraClass = 'form-messages-bottom-margin'){
var block = (this && this.block), attributes = (this && this.attributes) || {};
const attrs = extraClass ? {class: extraClass} : {}
pug_html = pug_html + "\u003Cdiv" + (pug.attrs(pug.merge([{"data-ol-form-messages-new-style": "","role": "alert"},attrs]), true)) + "\u003E\u003C\u002Fdiv\u003E";
};



















pug_mixins["customFormMessageNewStyle"] = pug_interp = function(key, kind, extraClass = 'mb-3'){
var block = (this && this.block), attributes = (this && this.attributes) || {};
extraClass = extraClass ? ' ' + extraClass : ''
if (kind === 'success') {
pug_html = pug_html + "\u003Cdiv" + (pug.attr("class", pug.classes(['notification notification-type-success' + extraClass], [true]), false, true)+pug.attr("hidden", true, true, true)+pug.attr("data-ol-custom-form-message", key, true, true)+" role=\"alert\" aria-live=\"polite\"") + "\u003E\u003Cdiv class=\"notification-icon\"\u003E";
pug_mixins["material-symbol"]('check_circle');
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"notification-content text-left\"\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
else
if (kind === 'danger') {
pug_html = pug_html + "\u003Cdiv" + (pug.attr("class", pug.classes(['notification notification-type-error' + extraClass], [true]), false, true)+pug.attr("hidden", true, true, true)+pug.attr("data-ol-custom-form-message", key, true, true)+" role=\"alert\" aria-live=\"polite\"") + "\u003E\u003Cdiv class=\"notification-icon\"\u003E";
pug_mixins["material-symbol"]('error');
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"notification-content text-left\"\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
else {
pug_html = pug_html + "\u003Cdiv" + (pug.attr("class", pug.classes(['notification notification-type-warning' + extraClass], [true]), false, true)+pug.attr("hidden", true, true, true)+pug.attr("data-ol-custom-form-message", key, true, true)+" role=\"alert\" aria-live=\"polite\"") + "\u003E\u003Cdiv class=\"notification-icon\"\u003E";
pug_mixins["material-symbol"]('warning');
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"notification-content text-left\"\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
};














pug_mixins["bootstrap-js"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
// iterate entrypointScripts('bootstrap')
;(function(){
  var $$obj = entrypointScripts('bootstrap');
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var file = $$obj[pug_index0];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)) + "\u003E\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var file = $$obj[pug_index0];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)) + "\u003E\u003C\u002Fscript\u003E";
    }
  }
}).call(this);

};
pug_mixins["foot-scripts"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
// iterate entrypointScripts(entrypoint)
;(function(){
  var $$obj = entrypointScripts(entrypoint);
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var file = $$obj[pug_index1];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)+pug.attr("defer", deferScripts, true, true)) + "\u003E\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var file = $$obj[pug_index1];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)+pug.attr("defer", deferScripts, true, true)) + "\u003E\u003C\u002Fscript\u003E";
    }
  }
}).call(this);

if (settings.devToolbar.enabled) {
// iterate entrypointScripts('devToolbar')
;(function(){
  var $$obj = entrypointScripts('devToolbar');
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var file = $$obj[pug_index2];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)+pug.attr("defer", deferScripts, true, true)) + "\u003E\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var file = $$obj[pug_index2];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)+pug.attr("defer", deferScripts, true, true)) + "\u003E\u003C\u002Fscript\u003E";
    }
  }
}).call(this);

}
if (typeof suppressAnalytics == 'undefined') {
// iterate entrypointScripts('tracking')
;(function(){
  var $$obj = entrypointScripts('tracking');
  if ('number' == typeof $$obj.length) {
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var file = $$obj[pug_index3];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)+pug.attr("defer", deferScripts, true, true)) + "\u003E\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index3 in $$obj) {
      $$l++;
      var file = $$obj[pug_index3];
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", file, true, true)+pug.attr("defer", deferScripts, true, true)) + "\u003E\u003C\u002Fscript\u003E";
    }
  }
}).call(this);

}
};
pug_html = pug_html + "\u003C!DOCTYPE html\u003E\u003Chtml" + (pug.attr("class", pug.classes([fixedSizeDocument ? 'fixed-size-document' : undefined], [true]), false, true)+pug.attr("lang", currentLngCode || 'en', true, true)) + "\u003E";
metadata = metadata || {}
let isWebsiteRedesign = false
let isApplicationPage = false
let enableIeeeBranding = true
entrypoint = 'marketing'
pug_html = pug_html + "\u003Chead\u003E";
if (metadata && metadata.title) {
pug_html = pug_html + "\u003Ctitle translate=\"no\"\u003E" + (pug.escape(null == (pug_interp = metadata.title + ' - ' + settings.appName + ', ' + translate('online_latex_editor')) ? "" : pug_interp)) + "\u003C\u002Ftitle\u003E\u003Cmeta" + (" name=\"twitter:title\""+pug.attr("content", metadata.title, true, true)) + "\u003E\u003Cmeta" + (" name=\"og:title\""+pug.attr("content", metadata.title, true, true)) + "\u003E";
}
else
if (typeof title == 'undefined') {
pug_html = pug_html + "\u003Ctitle translate=\"no\"\u003E" + (pug.escape(null == (pug_interp = settings.appName + ', ' + translate('online_latex_editor')) ? "" : pug_interp)) + "\u003C\u002Ftitle\u003E\u003Cmeta" + (" name=\"twitter:title\""+pug.attr("content", settings.appName + ', ' + translate('online_latex_editor'), true, true)) + "\u003E\u003Cmeta" + (" name=\"og:title\""+pug.attr("content", settings.appName + ', ' + translate('online_latex_editor'), true, true)) + "\u003E";
}
else {
pug_html = pug_html + "\u003Ctitle translate=\"no\"\u003E" + (pug.escape(null == (pug_interp = translate(title) + ' - ' + settings.appName + ', ' + translate('online_latex_editor')) ? "" : pug_interp)) + "\u003C\u002Ftitle\u003E\u003Cmeta" + (" name=\"twitter:title\""+pug.attr("content", translate(title), true, true)) + "\u003E\u003Cmeta" + (" name=\"og:title\""+pug.attr("content", translate(title), true, true)) + "\u003E";
}
if (metadata && metadata.description) {
pug_html = pug_html + "\u003Cmeta" + (" name=\"description\""+pug.attr("content", metadata.description, true, true)) + "\u003E\u003Cmeta" + (" itemprop=\"description\""+pug.attr("content", metadata.description, true, true)) + "\u003E";
}
else {
pug_html = pug_html + "\u003Cmeta" + (" name=\"description\""+pug.attr("content", translate('site_description'), true, true)) + "\u003E\u003Cmeta" + (" itemprop=\"description\""+pug.attr("content", translate('site_description'), true, true)) + "\u003E";
}
if (metadata && metadata.image && metadata.image.fields) {
pug_html = pug_html + "\u003Cmeta" + (" itemprop=\"image\""+pug.attr("content", metadata.image.fields.file.url, true, true)) + "\u003E\u003Cmeta" + (" name=\"image\""+pug.attr("content", metadata.image.fields.file.url, true, true)) + "\u003E";
}
else
if (metadata && metadata.image_src) {
pug_html = pug_html + "\u003Cmeta" + (" itemprop=\"image\""+pug.attr("content", metadata.image_src, true, true)) + "\u003E\u003Cmeta" + (" name=\"image\""+pug.attr("content", metadata.image_src, true, true)) + "\u003E";
}
else
if (settings.overleaf) {
pug_html = pug_html + "\u003Cmeta" + (" itemprop=\"image\""+pug.attr("content", buildImgPath('ol-brand/overleaf_og_logo.png'), true, true)) + "\u003E\u003Cmeta" + (" name=\"image\""+pug.attr("content", buildImgPath('ol-brand/overleaf_og_logo.png'), true, true)) + "\u003E";
}
else {
pug_html = pug_html + "\u003Cmeta" + (" itemprop=\"image\""+pug.attr("content", buildBaseAssetPath() + 'apple-touch-icon.png', true, true)) + "\u003E\u003Cmeta" + (" name=\"image\""+pug.attr("content", buildBaseAssetPath() + 'apple-touch-icon.png', true, true)) + "\u003E";
}
if (metadata && metadata.keywords) {
pug_html = pug_html + "\u003Cmeta" + (" name=\"keywords\""+pug.attr("content", metadata.keywords, true, true)) + "\u003E";
}
pug_html = pug_html + "\u003Cmeta" + (" itemprop=\"name\""+pug.attr("content", settings.appName + ', the Online LaTeX Editor', true, true)) + "\u003E";
if (metadata && metadata.robotsNoindexNofollow) {
pug_html = pug_html + "\u003Cmeta name=\"robots\" content=\"noindex, nofollow\"\u003E";
}
pug_html = pug_html + "\u003Cmeta" + (" name=\"twitter:card\""+pug.attr("content", metadata && metadata.twitterCardType ? metadata.twitterCardType : 'summary', true, true)) + "\u003E";
if (settings.social && settings.social.twitter && settings.social.twitter.handle) {
pug_html = pug_html + "\u003Cmeta" + (" name=\"twitter:site\""+pug.attr("content", '@' + settings.social.twitter.handle, true, true)) + "\u003E";
}
if (metadata && metadata.twitterDescription) {
pug_html = pug_html + "\u003Cmeta" + (" name=\"twitter:description\""+pug.attr("content", metadata.twitterDescription, true, true)) + "\u003E";
}
else {
pug_html = pug_html + "\u003Cmeta" + (" name=\"twitter:description\""+pug.attr("content", translate('site_description'), true, true)) + "\u003E";
}
if (metadata && metadata.twitterImage && metadata.twitterImage.fields) {
pug_html = pug_html + "\u003Cmeta" + (" name=\"twitter:image\""+pug.attr("content", metadata.twitterImage.fields.file.url, true, true)) + "\u003E\u003Cmeta" + (" name=\"twitter:image:alt\""+pug.attr("content", metadata.twitterImage.fields.title, true, true)) + "\u003E";
}
else
if (settings.overleaf) {
pug_html = pug_html + "\u003Cmeta" + (" name=\"twitter:image\""+pug.attr("content", buildImgPath('ol-brand/overleaf_og_logo.png'), true, true)) + "\u003E";
}
else {
pug_html = pug_html + "\u003Cmeta" + (" name=\"twitter:image\""+pug.attr("content", buildBaseAssetPath() + 'apple-touch-icon.png', true, true)) + "\u003E";
}
if (settings.social && settings.social.facebook && settings.social.facebook.appId) {
pug_html = pug_html + "\u003Cmeta" + (" property=\"fb:app_id\""+pug.attr("content", settings.social.facebook.appId, true, true)) + "\u003E";
}
if (metadata && metadata.openGraphDescription) {
pug_html = pug_html + "\u003Cmeta" + (" property=\"og:description\""+pug.attr("content", metadata.openGraphDescription, true, true)) + "\u003E";
}
else {
pug_html = pug_html + "\u003Cmeta" + (" property=\"og:description\""+pug.attr("content", translate('site_description'), true, true)) + "\u003E";
}
if (metadata && metadata.openGraphImage && metadata.openGraphImage.fields) {
pug_html = pug_html + "\u003Cmeta" + (" property=\"og:image\""+pug.attr("content", metadata.openGraphImage.fields.file.url, true, true)) + "\u003E";
}
else
if (settings.overleaf) {
pug_html = pug_html + "\u003Cmeta" + (" property=\"og:image\""+pug.attr("content", buildImgPath('ol-brand/overleaf_og_logo.png'), true, true)) + "\u003E";
}
else {
pug_html = pug_html + "\u003Cmeta" + (" property=\"og:image\""+pug.attr("content", buildBaseAssetPath() + 'apple-touch-icon.png', true, true)) + "\u003E";
}
if (metadata && metadata.openGraphType) {
pug_html = pug_html + "\u003Cmeta property=\"og:type\" metadata.openGraphType\u003E";
}
else {
pug_html = pug_html + "\u003Cmeta property=\"og:type\" content=\"website\"\u003E";
}
if (metadata && metadata.openGraphVideo) {
pug_html = pug_html + "\u003Cmeta" + (" property=\"og:video\""+pug.attr("content", metadata.openGraphVideo, true, true)) + "\u003E";
}
if (!metadata || metadata.viewport !== false) {
pug_html = pug_html + "\u003Cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, user-scalable=yes\"\u003E";
}
if (settings.robotsNoindex) {
pug_html = pug_html + "\u003Cmeta name=\"robots\" content=\"noindex\"\u003E";
}
pug_html = pug_html + "\u003Clink" + (" rel=\"icon\" sizes=\"32x32\""+pug.attr("href", buildBaseAssetPath() + 'favicon-32x32.png', true, true)) + "\u003E\u003Clink" + (" rel=\"icon\" sizes=\"16x16\""+pug.attr("href", buildBaseAssetPath() + 'favicon-16x16.png', true, true)) + "\u003E\u003Clink" + (" rel=\"icon\""+pug.attr("href", buildBaseAssetPath() + 'favicon.svg', true, true)+" type=\"image\u002Fsvg+xml\"") + "\u003E\u003Clink" + (" rel=\"apple-touch-icon\""+pug.attr("href", buildBaseAssetPath() + 'apple-touch-icon.png', true, true)) + "\u003E\u003Clink" + (" rel=\"mask-icon\""+pug.attr("href", buildBaseAssetPath() + 'mask-favicon.svg', true, true)+" color=\"#046530\"") + "\u003E";
if (metadata && metadata.canonicalURL) {
pug_html = pug_html + "\u003Clink" + (" rel=\"canonical\""+pug.attr("href", metadata.canonicalURL, true, true)) + "\u003E";
}
pug_html = pug_html + "\u003Clink" + (" rel=\"manifest\""+pug.attr("href", buildBaseAssetPath() + 'web.sitemanifest', true, true)) + "\u003E\u003Clink" + (" rel=\"stylesheet\""+pug.attr("href", buildCssPath(), true, true)+" id=\"main-stylesheet\"") + "\u003E";
// iterate entrypointStyles(entrypoint)
;(function(){
  var $$obj = entrypointStyles(entrypoint);
  if ('number' == typeof $$obj.length) {
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var file = $$obj[pug_index4];
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\""+pug.attr("href", file, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index4 in $$obj) {
      $$l++;
      var file = $$obj[pug_index4];
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\""+pug.attr("href", file, true, true)) + "\u003E";
    }
  }
}).call(this);

if (typeof suppressRelAlternateLinks == 'undefined') {
if (settings.i18n.subdomainLang) {
// iterate settings.i18n.subdomainLang
;(function(){
  var $$obj = settings.i18n.subdomainLang;
  if ('number' == typeof $$obj.length) {
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var subdomainDetails = $$obj[pug_index5];
if (!subdomainDetails.hide) {
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug.attr("href", subdomainDetails.url + currentUrl, true, true)+pug.attr("hreflang", subdomainDetails.lngCode, true, true)) + "\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var subdomainDetails = $$obj[pug_index5];
if (!subdomainDetails.hide) {
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug.attr("href", subdomainDetails.url + currentUrl, true, true)+pug.attr("hreflang", subdomainDetails.lngCode, true, true)) + "\u003E";
}
    }
  }
}).call(this);

}
}
if (entrypoint !== 'marketing') {
pug_html = pug_html + "\u003Clink" + (" rel=\"preload\""+pug.attr("href", buildJsPath(currentLngCode + '-json.js'), true, true)+" as=\"script\""+pug.attr("nonce", scriptNonce, true, true)) + "\u003E";
}
if (typeof suppressAnalytics == 'undefined') {
if ((typeof(ExposedSettings.gaTokenV4) != "undefined" || typeof(ExposedSettings.gaToken) != "undefined")) {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+" id=\"ga-loader\""+pug.attr("data-ga-token", ExposedSettings.gaToken, true, true)+pug.attr("data-ga-token-v4", ExposedSettings.gaTokenV4, true, true)+pug.attr("data-cookie-domain", ExposedSettings.cookieDomain, true, true)+pug.attr("data-session-analytics-id", getSessionAnalyticsId(), true, true)) + "\u003Evar gaSettings = document.querySelector('#ga-loader').dataset;\nvar gaid = gaSettings.gaTokenV4;\nvar gaToken = gaSettings.gaToken;\nvar cookieDomain = gaSettings.cookieDomain;\nvar sessionAnalyticsId = gaSettings.sessionAnalyticsId;\nif(gaid) {\n    var additionalGaConfig = sessionAnalyticsId ? { 'user_id': sessionAnalyticsId } : {};\n    window.dataLayer = window.dataLayer || [];\n    function gtag(){\n        dataLayer.push(arguments);\n    }\n    gtag('js', new Date());\n    gtag('config', gaid, { 'anonymize_ip': true, ...additionalGaConfig });\n}\nif (gaToken) {\n    window.ga = window.ga || function () {\n        (window.ga.q = window.ga.q || []).push(arguments);\n    }, window.ga.l = 1 * new Date();\n}\nvar loadGA = window.olLoadGA = function() {\n    if (gaid) {\n        var s = document.createElement('script');\n        s.setAttribute('async', 'async');\n        s.setAttribute('src', 'https:\u002F\u002Fwww.googletagmanager.com\u002Fgtag\u002Fjs?id=' + gaid);\n        document.querySelector('head').append(s);\n    } \n    if (gaToken) {\n        (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){\n        (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),\n        m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)\n        })(window,document,'script','\u002F\u002Fwww.google-analytics.com\u002Fanalytics.js','ga');\n        ga('create', gaToken, cookieDomain.replace(\u002F^\\.\u002F, \"\"));\n        ga('set', 'anonymizeIp', true);\n        if (sessionAnalyticsId) {\n            ga('set', 'userId', sessionAnalyticsId);\n        }\n        ga('send', 'pageview');\n    }\n};\n\u002F\u002F Check if consent given (features\u002Fcookie-banner)\nvar oaCookie = document.cookie.split('; ').find(function(cookie) {\n    return cookie.startsWith('oa=');\n});\nif(oaCookie) {\n    var oaCookieValue = oaCookie.split('=')[1];\n    if(oaCookieValue === '1') {\n        loadGA();\n    }\n}\n\u003C\u002Fscript\u003E";
}
if (typeof(ExposedSettings.gaTokenV4) === "undefined") {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)) + "\u003Ewindow.gtag = function() { console.log(\"would send to GA4\", arguments) };\u003C\u002Fscript\u003E";
}
if (typeof(ExposedSettings.gaToken) === "undefined") {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)) + "\u003Ewindow.ga = function() { console.log(\"would send to GA\", arguments) };\u003C\u002Fscript\u003E";
}
}
pug_html = pug_html + "\u003Cmeta" + (" name=\"ol-csrfToken\""+pug.attr("content", csrfToken, true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-baseAssetPath\""+pug.attr("content", buildBaseAssetPath(), true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-mathJaxPath\""+pug.attr("content", mathJaxPath, true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-dictionariesRoot\""+pug.attr("content", dictionariesRoot, true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-usersEmail\""+pug.attr("content", getUserEmail(), true, true)) + "\u003E\u003Cmeta name=\"ol-ab\" data-type=\"json\" content=\"{}\"\u003E\u003Cmeta" + (" name=\"ol-user_id\""+pug.attr("content", getLoggedInUserId(), true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-i18n\" data-type=\"json\""+pug.attr("content", {
					currentLangCode: currentLngCode,
				}, true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-ExposedSettings\" data-type=\"json\""+pug.attr("content", ExposedSettings, true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-splitTestVariants\" data-type=\"json\""+pug.attr("content", splitTestVariants || {}, true, true)) + "\u003E\u003Cmeta" + (" name=\"ol-splitTestInfo\" data-type=\"json\""+pug.attr("content", splitTestInfo || {}, true, true)) + "\u003E";
if (typeof settings.algolia != 'undefined') {
pug_html = pug_html + "\u003Cmeta" + (" name=\"ol-algolia\" data-type=\"json\""+pug.attr("content", {
						appId: settings.algolia.app_id,
						apiKey: settings.algolia.read_only_api_key,
						indexes: settings.algolia.indexes,
					}, true, true)) + "\u003E";
}
pug_html = pug_html + "\u003Cmeta" + (" name=\"ol-isManagedAccount\" data-type=\"boolean\""+pug.attr("content", isManagedAccount, true, true)) + "\u003E";
// iterate userRestrictions || []
;(function(){
  var $$obj = userRestrictions || [];
  if ('number' == typeof $$obj.length) {
      for (var pug_index6 = 0, $$l = $$obj.length; pug_index6 < $$l; pug_index6++) {
        var restriction = $$obj[pug_index6];
pug_html = pug_html + "\u003Cmeta" + (pug.attr("name", 'ol-cannot-' + restriction, true, true)+" data-type=\"boolean\""+pug.attr("content", true, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index6 in $$obj) {
      $$l++;
      var restriction = $$obj[pug_index6];
pug_html = pug_html + "\u003Cmeta" + (pug.attr("name", 'ol-cannot-' + restriction, true, true)+" data-type=\"boolean\""+pug.attr("content", true, true, true)) + "\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fhead\u003E\u003Cbody" + (pug.attr("class", pug.classes([{
			'thin-footer': showThinFooter,
			'website-redesign': isWebsiteRedesign === true || websiteRedesignOverride,
			'application-page': isApplicationPage,
		}], [true]), false, true)+" data-theme=\"default\"") + "\u003E";
if (settings.recaptcha && settings.recaptcha.siteKeyV3) {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("src", 'https://www.recaptcha.net/recaptcha/api.js?render=' + settings.recaptcha.siteKeyV3, true, true)+pug.attr("defer", deferScripts, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
if (typeof suppressSkipToContent == 'undefined') {
pug_html = pug_html + "\u003Ca class=\"skip-to-content\" href=\"#main-content\"\u003E" + (pug.escape(null == (pug_interp = translate('skip_to_content')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
if (typeof suppressNavbar === 'undefined') {
pug_mixins["nav-item"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cli" + (pug.attrs(pug.merge([{"role": "none"},attributes]), true)) + "\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fli\u003E";
};
pug_mixins["nav-link"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Ca" + (pug.attrs(pug.merge([{"class": "nav-link","role": "menuitem"},attributes]), true)) + "\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fa\u003E";
};
pug_mixins["dropdown-menu"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cul" + (pug.attrs(pug.merge([{"class": "dropdown-menu","role": "menu"},attributes]), true)) + "\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Ful\u003E";
};
pug_mixins["dropdown-menu-item"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cli role=\"none\"\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fli\u003E";
};
pug_mixins["dropdown-menu-link-item"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["dropdown-menu-item"].call({
block: function(){
pug_html = pug_html + "\u003Ca" + (pug.attrs(pug.merge([{"class": "dropdown-item","role": "menuitem"},attributes]), true)) + "\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fa\u003E";
}
});
};
pug_mixins["dropdown-menu-divider"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cli class=\"dropdown-divider d-none d-lg-block\" role=\"separator\"\u003E\u003C\u002Fli\u003E";
};
pug_mixins["material-symbol"] = pug_interp = function(icon, extraClass = null){
var block = (this && this.block), attributes = (this && this.attributes) || {};
extraClass = extraClass ? ' ' + extraClass : ''
pug_html = pug_html + "\u003Cspan" + (pug.attrs(pug.merge([{"class": pug.classes(['material-symbols' + extraClass], [true]),"aria-hidden": "true","translate": "no"},attributes]), true)) + "\u003E" + (pug.escape(null == (pug_interp = icon) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
};














pug_html = pug_html + "\u003Cnav" + (pug.attr("class", pug.classes(["navbar","navbar-default","navbar-main","navbar-expand-lg",{
		'website-redesign-navbar': isWebsiteRedesign,
	}], [false,false,false,false,true]), false, true)+pug.attr("aria-label", translate('primary'), true, true)) + "\u003E\u003Cdiv class=\"container-fluid navbar-container\"\u003E\u003Cdiv class=\"navbar-header\"\u003E\u003Ca" + (" class=\"navbar-brand\""+" href=\"\u002F\""+pug.attr("aria-label", settings.appName, true, true)) + "\u003E";
if (settings.nav.custom_logo) {
pug_html = pug_html + "\u003Cdiv" + (" class=\"navbar-logo\""+pug.attr("style", pug.style(`background-image:url("${settings.nav.custom_logo}")`), true, true)) + "\u003E\u003C\u002Fdiv\u003E";
}
if (nav.title) {
pug_html = pug_html + "\u003Cdiv class=\"navbar-title\"\u003E" + (pug.escape(null == (pug_interp = nav.title) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
if (!nav.title && !settings.nav.custom_logo) {
pug_html = pug_html + "\u003Cdiv class=\"navbar-logo\"\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003C\u002Fa\u003E";
var enableUpgradeButton = projectDashboardReact && usersBestSubscription && (usersBestSubscription.type === 'free' || usersBestSubscription.type === 'standalone-ai-add-on')
if (enableUpgradeButton) {
pug_html = pug_html + "\u003Ca class=\"btn btn-primary me-2 d-md-none\" href=\"\u002Fuser\u002Fsubscription\u002Fplans\" event-tracking=\"upgrade-button-click\" event-tracking-mb=\"true\" event-tracking-label=\"upgrade\" event-tracking-trigger=\"click\" event-segmentation=\"{&quot;source&quot;:&quot;dashboard-top&quot;,&quot;projectDashboardReact&quot;:&quot;enabled&quot;,&quot;isDashboardSidebarHidden&quot;:&quot;true&quot;,&quot;isScreenWidthLessThan768px&quot;:&quot;true&quot;}\"\u003E" + (pug.escape(null == (pug_interp = translate("upgrade")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
var canDisplayAdminMenu = hasAdminAccess()
var canDisplayAdminRedirect = canRedirectToAdminDomain()
var canDisplayProjectUrlLookup = settings.adminPrivilegeAvailable && canDisplayAdminMenu && hasAdminCapability('view-project-setting', false)
var canDisplaySplitTestMenu = hasFeature('saas') && ((canDisplayAdminMenu && hasAdminCapability('view-split-test')) || (getSessionUser() && getSessionUser().staffAccess && (getSessionUser().staffAccess.splitTestMetrics || getSessionUser().staffAccess.splitTestManagement)))
var canDisplaySurveyMenu = hasFeature('saas') && canDisplayAdminMenu && hasAdminCapability('manage-survey', false)
var canDisplayScriptLogMenu = hasFeature('saas') && hasAdminCapability('view-script-log', false) && canDisplayAdminMenu
if (typeof suppressNavbarRight === 'undefined') {
pug_html = pug_html + "\u003Cbutton" + (" class=\"navbar-toggler collapsed\""+" id=\"navbar-toggle-btn\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbar-main-collapse\" aria-controls=\"navbar-main-collapse\" aria-expanded=\"false\""+pug.attr("aria-label", 'Toggle ' + translate('navigation'), true, true)) + "\u003E";
pug_mixins["material-symbol"]('menu');
pug_html = pug_html + "\u003C\u002Fbutton\u003E\u003Cdiv class=\"navbar-collapse collapse\" id=\"navbar-main-collapse\"\u003E\u003Cul class=\"nav navbar-nav navbar-right ms-auto\" role=\"menubar\"\u003E";
if (canDisplayAdminMenu || canDisplayAdminRedirect || canDisplayProjectUrlLookup || canDisplaySplitTestMenu) {
pug_mixins["nav-item"].call({
block: function(){
pug_html = pug_html + "\u003Cbutton class=\"dropdown-toggle\" aria-haspopup=\"true\" aria-expanded=\"false\" data-bs-toggle=\"dropdown\" role=\"menuitem\" event-tracking=\"menu-expand\" event-tracking-mb=\"true\" event-tracking-trigger=\"click\" event-segmentation=\"{&quot;item&quot;:&quot;admin&quot;,&quot;location&quot;:&quot;top-menu&quot;}\"\u003EAdmin\u003C\u002Fbutton\u003E";
pug_mixins["dropdown-menu"].call({
block: function(){
if (canDisplayAdminMenu) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "Manage Site";
},
attributes: {"href": "\u002Fadmin"}
});
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "Manage Users";
},
attributes: {"href": "\u002Fadmin\u002Fuser"}
});
}
if (canDisplayProjectUrlLookup) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "Project URL Lookup";
},
attributes: {"href": "\u002Fadmin\u002Fproject"}
});
}
if (canDisplayAdminRedirect) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "Switch to Admin";
},
attributes: {"href": pug.escape(settings.adminUrl)}
});
}
if (canDisplaySplitTestMenu) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "Manage Feature Flags";
},
attributes: {"href": "\u002Fadmin\u002Fsplit-test"}
});
}
if (canDisplaySurveyMenu) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "Manage Surveys";
},
attributes: {"href": "\u002Fadmin\u002Fsurvey"}
});
}
if (canDisplayScriptLogMenu) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "View Script Logs";
},
attributes: {"href": "\u002Fadmin\u002Fscript-logs"}
});
}
},
attributes: {"class": "dropdown-menu-end"}
});
},
attributes: {"class": "dropdown subdued"}
});
}
pug_html = pug_html + "\u003C!-- loop over header_extras--\u003E";
// iterate nav.header_extras
;(function(){
  var $$obj = nav.header_extras;
  if ('number' == typeof $$obj.length) {
      for (var pug_index7 = 0, $$l = $$obj.length; pug_index7 < $$l; pug_index7++) {
        var item = $$obj[pug_index7];
if ((item.only_when_logged_in && getSessionUser())
				|| (item.only_when_logged_out && (!getSessionUser()))
				|| (!item.only_when_logged_out && !item.only_when_logged_in && !item.only_content_pages)
				|| (item.only_content_pages && (typeof suppressNavContentLinks === "undefined" || !suppressNavContentLinks))
){
	var showNavItem = true
} else {
	var showNavItem = false
}

if (showNavItem) {
if (item.dropdown) {
pug_mixins["nav-item"].call({
block: function(){
pug_html = pug_html + "\u003Cbutton" + (" class=\"dropdown-toggle\""+" aria-haspopup=\"true\" aria-expanded=\"false\" data-bs-toggle=\"dropdown\" role=\"menuitem\" event-tracking=\"menu-expand\" event-tracking-mb=\"true\" event-tracking-trigger=\"click\""+pug.attr("event-segmentation", {item: item.trackingKey, location: 'top-menu'}, true, true)) + "\u003E" + (null == (pug_interp = translate(item.text)) ? "" : pug_interp) + "\u003C\u002Fbutton\u003E";
pug_mixins["dropdown-menu"].call({
block: function(){
// iterate item.dropdown
;(function(){
  var $$obj = item.dropdown;
  if ('number' == typeof $$obj.length) {
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var child = $$obj[pug_index8];
if (child.divider) {
pug_mixins["dropdown-menu-divider"]();
}
else
if (child.isContactUs) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "\u003Cspan\u003E" + (pug.escape(null == (pug_interp = translate("contact_us")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
},
attributes: {"data-ol-open-contact-form-modal": "contact-us","data-bs-target": "#contactUsModal","href": pug.escape(true),"data-bs-toggle": "modal","event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": {"item":"contact","location":"top-menu"}}
});
}
else {
if (child.url) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
},
attributes: {"class": pug.classes([child.class], [true]),"href": pug.escape(child.url),"event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": pug.escape({item: child.trackingKey, location: 'top-menu'})}
});
}
else {
pug_mixins["dropdown-menu-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
}
});
}
}
      }
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var child = $$obj[pug_index8];
if (child.divider) {
pug_mixins["dropdown-menu-divider"]();
}
else
if (child.isContactUs) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "\u003Cspan\u003E" + (pug.escape(null == (pug_interp = translate("contact_us")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
},
attributes: {"data-ol-open-contact-form-modal": "contact-us","data-bs-target": "#contactUsModal","href": pug.escape(true),"data-bs-toggle": "modal","event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": {"item":"contact","location":"top-menu"}}
});
}
else {
if (child.url) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
},
attributes: {"class": pug.classes([child.class], [true]),"href": pug.escape(child.url),"event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": pug.escape({item: child.trackingKey, location: 'top-menu'})}
});
}
else {
pug_mixins["dropdown-menu-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
}
});
}
}
    }
  }
}).call(this);

},
attributes: {"class": "dropdown-menu-end"}
});
},
attributes: {"class": pug.classes(["dropdown",item.class], [false,true])}
});
}
else {
pug_mixins["nav-item"].call({
block: function(){
if (item.url) {
pug_mixins["nav-link"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(item.text)) ? "" : pug_interp);
},
attributes: {"class": pug.classes([item.class], [true]),"href": pug.escape(item.url),"event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": pug.escape({item: item.trackingKey, location: 'top-menu'})}
});
}
else {
pug_html = pug_html + (null == (pug_interp = translate(item.text)) ? "" : pug_interp);
}
},
attributes: {"class": pug.classes([item.class], [true])}
});
}
}
      }
  } else {
    var $$l = 0;
    for (var pug_index7 in $$obj) {
      $$l++;
      var item = $$obj[pug_index7];
if ((item.only_when_logged_in && getSessionUser())
				|| (item.only_when_logged_out && (!getSessionUser()))
				|| (!item.only_when_logged_out && !item.only_when_logged_in && !item.only_content_pages)
				|| (item.only_content_pages && (typeof suppressNavContentLinks === "undefined" || !suppressNavContentLinks))
){
	var showNavItem = true
} else {
	var showNavItem = false
}

if (showNavItem) {
if (item.dropdown) {
pug_mixins["nav-item"].call({
block: function(){
pug_html = pug_html + "\u003Cbutton" + (" class=\"dropdown-toggle\""+" aria-haspopup=\"true\" aria-expanded=\"false\" data-bs-toggle=\"dropdown\" role=\"menuitem\" event-tracking=\"menu-expand\" event-tracking-mb=\"true\" event-tracking-trigger=\"click\""+pug.attr("event-segmentation", {item: item.trackingKey, location: 'top-menu'}, true, true)) + "\u003E" + (null == (pug_interp = translate(item.text)) ? "" : pug_interp) + "\u003C\u002Fbutton\u003E";
pug_mixins["dropdown-menu"].call({
block: function(){
// iterate item.dropdown
;(function(){
  var $$obj = item.dropdown;
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var child = $$obj[pug_index9];
if (child.divider) {
pug_mixins["dropdown-menu-divider"]();
}
else
if (child.isContactUs) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "\u003Cspan\u003E" + (pug.escape(null == (pug_interp = translate("contact_us")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
},
attributes: {"data-ol-open-contact-form-modal": "contact-us","data-bs-target": "#contactUsModal","href": pug.escape(true),"data-bs-toggle": "modal","event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": {"item":"contact","location":"top-menu"}}
});
}
else {
if (child.url) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
},
attributes: {"class": pug.classes([child.class], [true]),"href": pug.escape(child.url),"event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": pug.escape({item: child.trackingKey, location: 'top-menu'})}
});
}
else {
pug_mixins["dropdown-menu-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
}
});
}
}
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var child = $$obj[pug_index9];
if (child.divider) {
pug_mixins["dropdown-menu-divider"]();
}
else
if (child.isContactUs) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + "\u003Cspan\u003E" + (pug.escape(null == (pug_interp = translate("contact_us")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
},
attributes: {"data-ol-open-contact-form-modal": "contact-us","data-bs-target": "#contactUsModal","href": pug.escape(true),"data-bs-toggle": "modal","event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": {"item":"contact","location":"top-menu"}}
});
}
else {
if (child.url) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
},
attributes: {"class": pug.classes([child.class], [true]),"href": pug.escape(child.url),"event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": pug.escape({item: child.trackingKey, location: 'top-menu'})}
});
}
else {
pug_mixins["dropdown-menu-item"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(child.text)) ? "" : pug_interp);
}
});
}
}
    }
  }
}).call(this);

},
attributes: {"class": "dropdown-menu-end"}
});
},
attributes: {"class": pug.classes(["dropdown",item.class], [false,true])}
});
}
else {
pug_mixins["nav-item"].call({
block: function(){
if (item.url) {
pug_mixins["nav-link"].call({
block: function(){
pug_html = pug_html + (null == (pug_interp = translate(item.text)) ? "" : pug_interp);
},
attributes: {"class": pug.classes([item.class], [true]),"href": pug.escape(item.url),"event-tracking": "menu-click","event-tracking-mb": "true","event-tracking-trigger": "click","event-segmentation": pug.escape({item: item.trackingKey, location: 'top-menu'})}
});
}
else {
pug_html = pug_html + (null == (pug_interp = translate(item.text)) ? "" : pug_interp);
}
},
attributes: {"class": pug.classes([item.class], [true])}
});
}
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C!-- logged out--\u003E";
if (!getSessionUser()) {
pug_html = pug_html + "\u003C!-- register link--\u003E";
if (hasFeature('registration-page')) {
pug_mixins["nav-item"].call({
block: function(){
pug_mixins["nav-link"].call({
block: function(){
pug_html = pug_html + (pug.escape(null == (pug_interp = translate('sign_up')) ? "" : pug_interp));
},
attributes: {"href": "\u002Fregister","event-tracking": "menu-click","event-tracking-action": "clicked","event-tracking-trigger": "click","event-tracking-mb": "true","event-segmentation": pug.escape({page: currentUrl, item: 'register', location: 'top-menu'})}
});
},
attributes: {"class": "primary"}
});
}
pug_html = pug_html + "\u003C!-- login link--\u003E";
pug_mixins["nav-item"].call({
block: function(){
pug_mixins["nav-link"].call({
block: function(){
pug_html = pug_html + (pug.escape(null == (pug_interp = translate('log_in')) ? "" : pug_interp));
},
attributes: {"href": "\u002Flogin","event-tracking": "menu-click","event-tracking-action": "clicked","event-tracking-trigger": "click","event-tracking-mb": "true","event-segmentation": pug.escape({page: currentUrl, item: 'login', location: 'top-menu'})}
});
}
});
}
pug_html = pug_html + "\u003C!-- projects link and account menu--\u003E";
if (getSessionUser()) {
pug_mixins["nav-item"].call({
block: function(){
pug_mixins["nav-link"].call({
block: function(){
pug_html = pug_html + (pug.escape(null == (pug_interp = translate('Projects')) ? "" : pug_interp));
},
attributes: {"href": "\u002Fproject"}
});
}
});
pug_mixins["nav-item"].call({
block: function(){
pug_html = pug_html + "\u003Cbutton class=\"dropdown-toggle\" aria-haspopup=\"true\" aria-expanded=\"false\" data-bs-toggle=\"dropdown\" role=\"menuitem\" event-tracking=\"menu-expand\" event-tracking-mb=\"true\" event-tracking-trigger=\"click\" event-segmentation=\"{&quot;item&quot;:&quot;account&quot;,&quot;location&quot;:&quot;top-menu&quot;}\"\u003E" + (pug.escape(null == (pug_interp = translate('Account')) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
pug_mixins["dropdown-menu"].call({
block: function(){
pug_mixins["dropdown-menu-item"].call({
block: function(){
pug_html = pug_html + "\u003Cdiv class=\"disabled dropdown-item\"\u003E" + (pug.escape(null == (pug_interp = getSessionUser().email) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
});
pug_mixins["dropdown-menu-divider"]();
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + (pug.escape(null == (pug_interp = translate('account_settings')) ? "" : pug_interp));
},
attributes: {"href": "\u002Fuser\u002Fsettings"}
});
if (nav.showSubscriptionLink) {
pug_mixins["dropdown-menu-link-item"].call({
block: function(){
pug_html = pug_html + (pug.escape(null == (pug_interp = translate('subscription')) ? "" : pug_interp));
},
attributes: {"href": "\u002Fuser\u002Fsubscription"}
});
}
pug_mixins["dropdown-menu-divider"]();
pug_mixins["dropdown-menu-item"].call({
block: function(){
pug_html = pug_html + "\u003Cbutton class=\"btn-link text-left dropdown-menu-button dropdown-item\" role=\"menuitem\" tabindex=\"-1\" form=\"logOutForm\"\u003E" + (pug.escape(null == (pug_interp = translate('log_out')) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cform method=\"POST\" action=\"\u002Flogout\" id=\"logOutForm\"\u003E\u003Cinput" + (" name=\"_csrf\" type=\"hidden\""+pug.attr("value", csrfToken, true, true)) + "\u003E\u003C\u002Fform\u003E";
}
});
},
attributes: {"class": "dropdown-menu-end"}
});
},
attributes: {"class": "dropdown"}
});
}
pug_html = pug_html + "\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fnav\u003E";
}
pug_html = pug_html + "\u003Cmain class=\"content content-alt\" id=\"main-content\"\u003E\u003Cdiv class=\"container\"\u003E\u003Cdiv class=\"row\"\u003E\u003Cdiv class=\"registration-message\"\u003E";
if (sharedProjectData.user_first_name !== undefined) {
pug_html = pug_html + "\u003Ch1\u003E" + (pug.escape(null == (pug_interp = translate("user_wants_you_to_see_project", {username:sharedProjectData.user_first_name, projectname:""})) ? "" : pug_interp)) + "\u003Cem\u003E" + (pug.escape(null == (pug_interp = sharedProjectData.project_name) ? "" : pug_interp)) + "\u003C\u002Fem\u003E\u003C\u002Fh1\u003E\u003Cdiv\u003E" + (pug.escape(null == (pug_interp = translate("join_sl_to_view_project")) ? "" : pug_interp)) + ".\u003C\u002Fdiv\u003E\u003Cdiv\u003E" + (pug.escape(null == (pug_interp = translate("already_have_sl_account")) ? "" : pug_interp)) + "\n\u003Ca href=\"\u002Flogin\"\u003E" + (pug.escape(null == (pug_interp = translate("login_here")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E";
}
else
if (newTemplateData.templateName !== undefined) {
pug_html = pug_html + "\u003Ch1\u003E" + (pug.escape(null == (pug_interp = translate("register_to_edit_template", {templateName:newTemplateData.templateName})) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv\u003E" + (pug.escape(null == (pug_interp = translate("already_have_sl_account")) ? "" : pug_interp)) + "\u003Ca href=\"\u002Flogin\"\u003E" + (pug.escape(null == (pug_interp = translate("login_here")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"row\"\u003E\u003Cdiv class=\"col-lg-6 offset-lg-3 col-xl-4 offset-xl-4\"\u003E\u003Cdiv class=\"card\"\u003E\u003Cdiv class=\"card-body\"\u003E\u003Cdiv class=\"page-header\"\u003E\u003Ch1\u003E" + (pug.escape(null == (pug_interp = translate("register")) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003C\u002Fdiv\u003E\u003Cform name=\"registerForm\" data-ol-async-form action=\"\u002Fregister\" method=\"POST\"\u003E\u003Cinput" + (" name=\"_csrf\" type=\"hidden\""+pug.attr("value", csrfToken, true, true)) + "\u003E";
pug_mixins["formMessagesNewStyle"]();
pug_mixins["customFormMessageNewStyle"].call({
block: function(){
pug_html = pug_html + "This email is already registered.\n\u003Ca href=\"\u002Flogin\"\u003ELog in instead.\u003C\u002Fa\u003E";
}
}, 'email-already-registered', 'danger');
pug_mixins["customFormMessageNewStyle"].call({
block: function(){
pug_html = pug_html + "The passwords do not match.";
}
}, 'password-mismatch', 'danger');
pug_mixins["customFormMessageNewStyle"].call({
block: function(){
pug_html = pug_html + "Please use a valid email and a password with at least 8 characters.";
}
}, 'invalid-registration', 'danger');
pug_html = pug_html + "\u003Cdiv class=\"form-group\"\u003E\u003Clabel for=\"email\"\u003E" + (pug.escape(null == (pug_interp = translate("email")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003Cinput class=\"form-control\" id=\"email\" name=\"email\" type=\"email\" required autofocus=\"true\" autocomplete=\"username\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"form-group\"\u003E\u003Clabel for=\"password\"\u003E" + (pug.escape(null == (pug_interp = translate("password")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003Cinput" + (" class=\"form-control\""+" id=\"password\" name=\"password\" type=\"password\" autocomplete=\"new-password\""+pug.attr("required", true, true, true)+pug.attr("minlength", settings.passwordStrengthOptions.length.min, true, true)) + "\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"form-group\"\u003E\u003Clabel for=\"passwordConfirmation\"\u003EConfirm password\u003C\u002Flabel\u003E\u003Cinput" + (" class=\"form-control\""+" id=\"passwordConfirmation\" name=\"passwordConfirmation\" type=\"password\" autocomplete=\"new-password\""+pug.attr("required", true, true, true)+pug.attr("minlength", settings.passwordStrengthOptions.length.min, true, true)) + "\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"actions\"\u003E\u003Cbutton class=\"btn-primary btn\" type=\"submit\" data-ol-disabled-inflight\u003E\u003Cspan data-ol-inflight=\"idle\"\u003ECreate account\u003C\u002Fspan\u003E\u003Cspan hidden data-ol-inflight=\"pending\"\u003ECreating account...\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003Ca class=\"float-end\" href=\"\u002Flogin\"\u003ELog in\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fform\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fmain\u003E";
if (typeof suppressFooter === 'undefined') {
if (showThinFooter) {
pug_html = pug_html + "\u003Cfooter class=\"site-footer\"\u003E";
var showLanguagePicker = Object.keys(settings.i18n.subdomainLang).length > 1
var hasCustomLeftNav = nav.left_footer && nav.left_footer.length > 0
pug_html = pug_html + "\u003Cdiv class=\"site-footer-content hidden-print\"\u003E\u003Cdiv class=\"row\"\u003E\u003Cul class=\"site-footer-items col-lg-9\"\u003E";
if (!settings.nav.hide_powered_by) {
pug_html = pug_html + "\u003Cli\u003E© 2025\n\u003Ca href=\"https:\u002F\u002Fwww.overleaf.com\u002Ffor\u002Fenterprises\"\u003EPowered by Overleaf\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
if (showLanguagePicker || hasCustomLeftNav) {
pug_html = pug_html + "\u003Cli\u003E\u003Cstrong class=\"text-muted\"\u003E|\u003C\u002Fstrong\u003E\u003C\u002Fli\u003E";
}
}
if (showLanguagePicker) {
pug_mixins["material-symbol"] = pug_interp = function(icon, extraClass = null){
var block = (this && this.block), attributes = (this && this.attributes) || {};
extraClass = extraClass ? ' ' + extraClass : ''
pug_html = pug_html + "\u003Cspan" + (pug.attrs(pug.merge([{"class": pug.classes(['material-symbols' + extraClass], [true]),"aria-hidden": "true","translate": "no"},attributes]), true)) + "\u003E" + (pug.escape(null == (pug_interp = icon) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
};














pug_html = pug_html + "\u003Cli class=\"dropdown dropup subdued language-picker\" dropdown\u003E\u003Cbutton" + (" class=\"btn btn-link btn-inline-link\""+" id=\"language-picker-toggle\""+pug.attr("dropdown-toggle", true, true, true)+pug.attr("data-ol-lang-selector-tooltip", true, true, true)+" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\""+pug.attr("aria-label", 'Select ' + translate('language'), true, true)+pug.attr("tooltip", translate('language'), true, true)+pug.attr("title", translate('language'), true, true)) + "\u003E";
pug_mixins["material-symbol"]('translate');
pug_html = pug_html + "&nbsp;\u003Cspan class=\"language-picker-text\"\u003E" + (pug.escape(null == (pug_interp = settings.translatedLanguages[currentLngCode]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003Cul class=\"dropdown-menu dropdown-menu-sm-width\" role=\"menu\" aria-labelledby=\"language-picker-toggle\"\u003E\u003Cli class=\"dropdown-header\"\u003E" + (pug.escape(null == (pug_interp = translate("language")) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
// iterate settings.i18n.subdomainLang
;(function(){
  var $$obj = settings.i18n.subdomainLang;
  if ('number' == typeof $$obj.length) {
      for (var subdomain = 0, $$l = $$obj.length; subdomain < $$l; subdomain++) {
        var subdomainDetails = $$obj[subdomain];
if (!subdomainDetails.hide) {
let isActive = subdomainDetails.lngCode === currentLngCode
pug_html = pug_html + ("\u003Cli class=\"lng-option\"\u003E\u003Ca" + (pug.attr("class", pug.classes(["menu-indent",['dropdown-item', {active: isActive}]], [false,true]), false, true)+pug.attr("href", subdomainDetails.url + currentUrlWithQueryParams, true, true)+" role=\"menuitem\""+pug.attr("aria-selected", isActive ? 'true' : 'false', true, true)) + "\u003E" + (pug.escape(null == (pug_interp = settings.translatedLanguages[subdomainDetails.lngCode]) ? "" : pug_interp)));
if (subdomainDetails.lngCode === currentLngCode) {
pug_mixins["material-symbol"]('check', 'dropdown-item-trailing-icon');
}
pug_html = pug_html + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var subdomain in $$obj) {
      $$l++;
      var subdomainDetails = $$obj[subdomain];
if (!subdomainDetails.hide) {
let isActive = subdomainDetails.lngCode === currentLngCode
pug_html = pug_html + ("\u003Cli class=\"lng-option\"\u003E\u003Ca" + (pug.attr("class", pug.classes(["menu-indent",['dropdown-item', {active: isActive}]], [false,true]), false, true)+pug.attr("href", subdomainDetails.url + currentUrlWithQueryParams, true, true)+" role=\"menuitem\""+pug.attr("aria-selected", isActive ? 'true' : 'false', true, true)) + "\u003E" + (pug.escape(null == (pug_interp = settings.translatedLanguages[subdomainDetails.lngCode]) ? "" : pug_interp)));
if (subdomainDetails.lngCode === currentLngCode) {
pug_mixins["material-symbol"]('check', 'dropdown-item-trailing-icon');
}
pug_html = pug_html + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E\u003C\u002Fli\u003E";
}
if (showLanguagePicker && hasCustomLeftNav) {
pug_html = pug_html + "\u003Cli\u003E\u003Cstrong class=\"text-muted\"\u003E|\u003C\u002Fstrong\u003E\u003C\u002Fli\u003E";
}
// iterate nav.left_footer
;(function(){
  var $$obj = nav.left_footer;
  if ('number' == typeof $$obj.length) {
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var item = $$obj[pug_index11];
pug_html = pug_html + "\u003Cli\u003E";
if (item.url) {
pug_html = pug_html + "\u003Ca" + (pug.attr("class", pug.classes([item.class], [true]), false, true)+pug.attr("href", item.url, true, true)) + "\u003E" + (null == (pug_interp = translate(item.text)) ? "" : pug_interp) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + (null == (pug_interp = item.text) ? "" : pug_interp);
}
pug_html = pug_html + "\u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var item = $$obj[pug_index11];
pug_html = pug_html + "\u003Cli\u003E";
if (item.url) {
pug_html = pug_html + "\u003Ca" + (pug.attr("class", pug.classes([item.class], [true]), false, true)+pug.attr("href", item.url, true, true)) + "\u003E" + (null == (pug_interp = translate(item.text)) ? "" : pug_interp) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + (null == (pug_interp = item.text) ? "" : pug_interp);
}
pug_html = pug_html + "\u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E\u003Cul class=\"site-footer-items col-lg-3 text-end\"\u003E";
// iterate nav.right_footer
;(function(){
  var $$obj = nav.right_footer;
  if ('number' == typeof $$obj.length) {
      for (var pug_index12 = 0, $$l = $$obj.length; pug_index12 < $$l; pug_index12++) {
        var item = $$obj[pug_index12];
pug_html = pug_html + "\u003Cli\u003E";
if (item.url) {
pug_html = pug_html + "\u003Ca" + (pug.attr("class", pug.classes([item.class], [true]), false, true)+pug.attr("href", item.url, true, true)+pug.attr("aria-label", item.label, true, true)) + "\u003E" + (null == (pug_interp = item.text) ? "" : pug_interp) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + (null == (pug_interp = item.text) ? "" : pug_interp);
}
pug_html = pug_html + "\u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index12 in $$obj) {
      $$l++;
      var item = $$obj[pug_index12];
pug_html = pug_html + "\u003Cli\u003E";
if (item.url) {
pug_html = pug_html + "\u003Ca" + (pug.attr("class", pug.classes([item.class], [true]), false, true)+pug.attr("href", item.url, true, true)+pug.attr("aria-label", item.label, true, true)) + "\u003E" + (null == (pug_interp = item.text) ? "" : pug_interp) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + (null == (pug_interp = item.text) ? "" : pug_interp);
}
pug_html = pug_html + "\u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Ffooter\u003E";
}
else {
pug_html = pug_html + "\u003Cfooter class=\"fat-footer hidden-print\"\u003E\u003Cdiv class=\"fat-footer-container\"\u003E\u003Cdiv" + (pug.attr("class", pug.classes(["fat-footer-sections",{hidden: hideFatFooter}], [false,true]), false, true)) + "\u003E\u003Cdiv class=\"footer-section\" id=\"footer-brand\"\u003E\u003Ca" + (" class=\"footer-brand\""+" href=\"\u002F\""+pug.attr("aria-label", settings.appName, true, true)) + "\u003E\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"footer-section\"\u003E\u003Ch2 class=\"footer-section-heading\"\u003E" + (pug.escape(null == (pug_interp = translate('About')) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cul class=\"list-unstyled\"\u003E\u003Cli\u003E\u003Ca href=\"\u002Fabout\"\u003E" + (pug.escape(null == (pug_interp = translate('footer_about_us')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"https:\u002F\u002Fdigitalscience.pinpointhq.com\u002F\"\u003E" + (pug.escape(null == (pug_interp = translate('careers')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Fblog\"\u003E" + (pug.escape(null == (pug_interp = translate('blog')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"footer-section\"\u003E\u003Ch2 class=\"footer-section-heading\"\u003E" + (pug.escape(null == (pug_interp = translate('solutions')) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cul class=\"list-unstyled\"\u003E\u003Cli\u003E\u003Ca href=\"\u002Ffor\u002Fenterprises\"\u003E" + (pug.escape(null == (pug_interp = translate('for_business')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Ffor\u002Funiversities\"\u003E" + (pug.escape(null == (pug_interp = translate('for_universities')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Ffor\u002Fgovernment\"\u003E" + (pug.escape(null == (pug_interp = translate('for_government')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Ffor\u002Fpublishers\"\u003E" + (pug.escape(null == (pug_interp = translate('for_publishers')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Fabout\u002Fcustomer-stories\"\u003E" + (pug.escape(null == (pug_interp = translate('customer_stories')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"footer-section\"\u003E\u003Ch2 class=\"footer-section-heading\"\u003E" + (pug.escape(null == (pug_interp = translate('learn')) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cul class=\"list-unstyled\"\u003E\u003Cli\u003E\u003Ca href=\"\u002Flearn\u002Flatex\u002FLearn_LaTeX_in_30_minutes\"\u003E" + (pug.escape(null == (pug_interp = translate('latex_in_thirty_minutes')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Flatex\u002Ftemplates\"\u003E" + (pug.escape(null == (pug_interp = translate('templates')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Fevents\u002Fwebinars\"\u003E" + (pug.escape(null == (pug_interp = translate('webinars')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Flearn\u002Flatex\u002FTutorials\"\u003E" + (pug.escape(null == (pug_interp = translate('tutorials')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Flearn\u002Flatex\u002FInserting_Images\"\u003E" + (pug.escape(null == (pug_interp = translate('how_to_insert_images')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Flearn\u002Flatex\u002FTables\"\u003E" + (pug.escape(null == (pug_interp = translate('how_to_create_tables')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"footer-section\"\u003E\u003Ch2 class=\"footer-section-heading\"\u003E" + (null == (pug_interp = translate('pricing')) ? "" : pug_interp) + "\u003C\u002Fh2\u003E\u003Cul class=\"list-unstyled\"\u003E\u003Cli\u003E\u003Ca href=\"\u002Fuser\u002Fsubscription\u002Fplans?itm_referrer=footer-for-indv\"\u003E" + (pug.escape(null == (pug_interp = translate('for_individuals')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Fuser\u002Fsubscription\u002Fplans?plan=group&amp;itm_referrer=footer-for-groups\"\u003E" + (null == (pug_interp = translate('for_groups_and_organizations')) ? "" : pug_interp) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Fuser\u002Fsubscription\u002Fplans?itm_referrer=footer-for-students#student-annual\"\u003E" + (pug.escape(null == (pug_interp = translate('for_students')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"footer-section\"\u003E\u003Ch2 class=\"footer-section-heading\"\u003E" + (pug.escape(null == (pug_interp = translate('get_involved')) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cul class=\"list-unstyled\"\u003E\u003Cli\u003E\u003Ca href=\"https:\u002F\u002Fforms.gle\u002F67PSpN1bLnjGCmPQ9\"\u003E" + (pug.escape(null == (pug_interp = translate('let_us_know_what_you_think')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
if (user) {
pug_html = pug_html + "\u003Cli\u003E\u003Ca href=\"\u002Fbeta\u002Fparticipate\"\u003E" + (pug.escape(null == (pug_interp = translate('join_beta_program')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
}
pug_html = pug_html + "\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"footer-section\"\u003E\u003Ch2 class=\"footer-section-heading\"\u003E" + (pug.escape(null == (pug_interp = translate('help')) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cul class=\"list-unstyled\"\u003E\u003Cli\u003E\u003Ca href=\"\u002Flearn\"\u003E" + (pug.escape(null == (pug_interp = translate('Documentation')) ? "" : pug_interp)) + " \u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"\u002Fcontact\"\u003E" + (pug.escape(null == (pug_interp = translate('footer_contact_us')) ? "" : pug_interp)) + " \u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca href=\"https:\u002F\u002Fstatus.overleaf.com\u002F\"\u003E" + (pug.escape(null == (pug_interp = translate('website_status')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fat-footer-base\"\u003E\u003Cdiv class=\"fat-footer-base-section fat-footer-base-meta\"\u003E\u003Cdiv class=\"fat-footer-base-item\"\u003E\u003Cdiv class=\"fat-footer-base-copyright\"\u003E© " + (pug.escape(null == (pug_interp = new Date().getFullYear()) ? "" : pug_interp)) + " Overleaf\u003C\u002Fdiv\u003E\u003Ca href=\"\u002Flegal\"\u003E" + (pug.escape(null == (pug_interp = translate('privacy_and_terms')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Ca href=\"https:\u002F\u002Fwww.digital-science.com\u002Fsecurity-certifications\u002F\"\u003E" + (pug.escape(null == (pug_interp = translate('compliance')) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Cul class=\"fat-footer-base-item list-unstyled fat-footer-base-language\"\u003E";
pug_mixins["material-symbol"] = pug_interp = function(icon, extraClass = null){
var block = (this && this.block), attributes = (this && this.attributes) || {};
extraClass = extraClass ? ' ' + extraClass : ''
pug_html = pug_html + "\u003Cspan" + (pug.attrs(pug.merge([{"class": pug.classes(['material-symbols' + extraClass], [true]),"aria-hidden": "true","translate": "no"},attributes]), true)) + "\u003E" + (pug.escape(null == (pug_interp = icon) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
};














pug_html = pug_html + "\u003Cli class=\"dropdown dropup subdued language-picker\" dropdown\u003E\u003Cbutton" + (" class=\"btn btn-link btn-inline-link\""+" id=\"language-picker-toggle\""+pug.attr("dropdown-toggle", true, true, true)+pug.attr("data-ol-lang-selector-tooltip", true, true, true)+" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\""+pug.attr("aria-label", 'Select ' + translate('language'), true, true)+pug.attr("tooltip", translate('language'), true, true)+pug.attr("title", translate('language'), true, true)) + "\u003E";
pug_mixins["material-symbol"]('translate');
pug_html = pug_html + "&nbsp;\u003Cspan class=\"language-picker-text\"\u003E" + (pug.escape(null == (pug_interp = settings.translatedLanguages[currentLngCode]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003Cul class=\"dropdown-menu dropdown-menu-sm-width\" role=\"menu\" aria-labelledby=\"language-picker-toggle\"\u003E\u003Cli class=\"dropdown-header\"\u003E" + (pug.escape(null == (pug_interp = translate("language")) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
// iterate settings.i18n.subdomainLang
;(function(){
  var $$obj = settings.i18n.subdomainLang;
  if ('number' == typeof $$obj.length) {
      for (var subdomain = 0, $$l = $$obj.length; subdomain < $$l; subdomain++) {
        var subdomainDetails = $$obj[subdomain];
if (!subdomainDetails.hide) {
let isActive = subdomainDetails.lngCode === currentLngCode
pug_html = pug_html + ("\u003Cli class=\"lng-option\"\u003E\u003Ca" + (pug.attr("class", pug.classes(["menu-indent",['dropdown-item', {active: isActive}]], [false,true]), false, true)+pug.attr("href", subdomainDetails.url + currentUrlWithQueryParams, true, true)+" role=\"menuitem\""+pug.attr("aria-selected", isActive ? 'true' : 'false', true, true)) + "\u003E" + (pug.escape(null == (pug_interp = settings.translatedLanguages[subdomainDetails.lngCode]) ? "" : pug_interp)));
if (subdomainDetails.lngCode === currentLngCode) {
pug_mixins["material-symbol"]('check', 'dropdown-item-trailing-icon');
}
pug_html = pug_html + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var subdomain in $$obj) {
      $$l++;
      var subdomainDetails = $$obj[subdomain];
if (!subdomainDetails.hide) {
let isActive = subdomainDetails.lngCode === currentLngCode
pug_html = pug_html + ("\u003Cli class=\"lng-option\"\u003E\u003Ca" + (pug.attr("class", pug.classes(["menu-indent",['dropdown-item', {active: isActive}]], [false,true]), false, true)+pug.attr("href", subdomainDetails.url + currentUrlWithQueryParams, true, true)+" role=\"menuitem\""+pug.attr("aria-selected", isActive ? 'true' : 'false', true, true)) + "\u003E" + (pug.escape(null == (pug_interp = settings.translatedLanguages[subdomainDetails.lngCode]) ? "" : pug_interp)));
if (subdomainDetails.lngCode === currentLngCode) {
pug_mixins["material-symbol"]('check', 'dropdown-item-trailing-icon');
}
pug_html = pug_html + "\u003C\u002Fa\u003E\u003C\u002Fli\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fat-footer-base-section fat-footer-base-social\"\u003E\u003Cdiv class=\"fat-footer-base-item\"\u003E\u003Ca class=\"fat-footer-social x-logo\" href=\"https:\u002F\u002Fx.com\u002Foverleaf\"\u003E\u003Csvg xmlns=\"http:\u002F\u002Fwww.w3.org\u002F2000\u002Fsvg\" viewBox=\"0 0 1200 1227\" height=\"25\"\u003E\u003Cpath d=\"M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fsvg\u003E\u003Cspan class=\"visually-hidden\"\u003E" + (pug.escape(null == (pug_interp = translate("app_on_x", {social: "X"})) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"fat-footer-social facebook-logo\" href=\"https:\u002F\u002Fwww.facebook.com\u002Foverleaf.editor\"\u003E\u003Csvg xmlns=\"http:\u002F\u002Fwww.w3.org\u002F2000\u002Fsvg\" viewBox=\"0 0 666.66668 666.66717\" height=\"25\"\u003E\u003Cdefs\u003E\u003CclipPath id=\"a\" clipPathUnits=\"userSpaceOnUse\"\u003E\u003Cpath d=\"M0 700h700V0H0Z\"\u003E\u003C\u002Fpath\u003E\u003C\u002FclipPath\u003E\u003C\u002Fdefs\u003E\u003Cg clip-path=\"url(#a)\" transform=\"matrix(1.33333 0 0 -1.33333 -133.333 800)\"\u003E\u003Cpath class=\"background\" d=\"M0 0c0 138.071-111.929 250-250 250S-500 138.071-500 0c0-117.245 80.715-215.622 189.606-242.638v166.242h-51.552V0h51.552v32.919c0 85.092 38.508 124.532 122.048 124.532 15.838 0 43.167-3.105 54.347-6.211V81.986c-5.901.621-16.149.932-28.882.932-40.993 0-56.832-15.528-56.832-55.9V0h81.659l-14.028-76.396h-67.631v-171.773C-95.927-233.218 0-127.818 0 0\" fill=\"#0866ff\" transform=\"translate(600 350)\"\u003E\u003C\u002Fpath\u003E\u003Cpath class=\"text\" d=\"m0 0 14.029 76.396H-67.63v27.019c0 40.372 15.838 55.899 56.831 55.899 12.733 0 22.981-.31 28.882-.931v69.253c-11.18 3.106-38.509 6.212-54.347 6.212-83.539 0-122.048-39.441-122.048-124.533V76.396h-51.552V0h51.552v-166.242a250.559 250.559 0 0 1 60.394-7.362c10.254 0 20.358.632 30.288 1.831V0Z\" fill=\"#fff\" transform=\"translate(447.918 273.604)\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003C\u002Fsvg\u003E\u003Cspan class=\"visually-hidden\"\u003E" + (pug.escape(null == (pug_interp = translate("app_on_x", {social: "Facebook"})) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"fat-footer-social linkedin-logo\" href=\"https:\u002F\u002Fwww.linkedin.com\u002Fcompany\u002Fwritelatex-limited\"\u003E\u003Csvg xmlns=\"http:\u002F\u002Fwww.w3.org\u002F2000\u002Fsvg\" viewBox=\"0 0 72 72\" height=\"25\"\u003E\u003Cg fill=\"none\" fill-rule=\"evenodd\"\u003E\u003Cpath class=\"background\" fill=\"#0B66C3\" d=\"M8 72h56a8 8 0 0 0 8-8V8a8 8 0 0 0-8-8H8a8 8 0 0 0-8 8v56a8 8 0 0 0 8 8\"\u003E\u003C\u002Fpath\u003E\u003Cpath class=\"text\" fill=\"#FFF\" d=\"M62 62H51.316V43.802c0-4.99-1.896-7.777-5.845-7.777-4.296 0-6.54 2.901-6.54 7.777V62H28.632V27.333H38.93v4.67s3.096-5.729 10.453-5.729c7.353 0 12.617 4.49 12.617 13.777zM16.35 22.794c-3.508 0-6.35-2.864-6.35-6.397C10 12.864 12.842 10 16.35 10c3.507 0 6.347 2.864 6.347 6.397 0 3.533-2.84 6.397-6.348 6.397ZM11.032 62h10.736V27.333H11.033V62\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003C\u002Fsvg\u003E\u003Cspan class=\"visually-hidden\"\u003E" + (pug.escape(null == (pug_interp = translate("app_on_x", {social: "LinkedIn"})) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Ffooter\u003E";
}
}
if (typeof suppressPugCookieBanner == 'undefined') {
pug_html = pug_html + "\u003Csection" + (" class=\"cookie-banner hidden-print hidden\""+pug.attr("aria-label", translate('cookie_banner'), true, true)) + "\u003E\u003Cdiv class=\"cookie-banner-content\"\u003E" + (null == (pug_interp = translate('cookie_banner_info', {}, [{ name: 'a', attrs: { href: '/legal#Cookies' }}])) ? "" : pug_interp) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"cookie-banner-actions\"\u003E\u003Cbutton class=\"btn btn-link btn-sm\" type=\"button\" data-ol-cookie-banner-set-consent=\"essential\"\u003E" + (pug.escape(null == (pug_interp = translate('essential_cookies_only')) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-primary btn-sm\" type=\"button\" data-ol-cookie-banner-set-consent=\"all\"\u003E" + (pug.escape(null == (pug_interp = translate('accept_all_cookies')) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003C\u002Fsection\u003E";
}
pug_html = pug_html + (null == (pug_interp = moduleIncludes('contactModal-marketing', locals)) ? "" : pug_interp);
if (settings.devToolbar.enabled) {
pug_html = pug_html + "\u003Cdiv id=\"dev-toolbar\"\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003C\u002Fbody\u003E";
pug_mixins["bootstrap-js"]();
pug_mixins["foot-scripts"]();
if ((customerIoEnabled && ExposedSettings.cioWriteKey && ExposedSettings.cioSiteId)) {
function boolAttr(value) {
	return value !== undefined ? String(value) : null;
}
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\" id=\"cio-loader\""+pug.attr("nonce", scriptNonce, true, true)+pug.attr("data-best-subscription", (usersBestSubscription && usersBestSubscription.type), true, true)+pug.attr("data-ai-blocked", boolAttr(aiBlocked), true, true)+pug.attr("data-has-ai-assist", boolAttr(hasAiAssist), true, true)+pug.attr("data-cio-write-key", ExposedSettings.cioWriteKey, true, true)+pug.attr("data-cio-site-id", ExposedSettings.cioSiteId, true, true)+pug.attr("data-session-analytics-id", getSessionAnalyticsId(), true, true)+pug.attr("data-user-id", getLoggedInUserId(), true, true)+pug.attr("data-last-active", lastActive, true, true)+pug.attr("data-sign-up-date", signUpDate, true, true)+pug.attr("data-subject-area", subjectArea, true, true)+pug.attr("data-role", role, true, true)+pug.attr("data-used-latex", usedLatex, true, true)+pug.attr("data-primary-occupation", primaryOccupation, true, true)) + "\u003Efunction parseBool(value) {\n\treturn value === 'true' ? true : value === 'false' ? false : undefined;\n}\n\nvar cioSettings = document.querySelector('#cio-loader').dataset;\nvar analyticsId = cioSettings.sessionAnalyticsId;\nvar siteId = cioSettings.cioSiteId;\nvar writeKey = cioSettings.cioWriteKey;\nvar userId = cioSettings.userId;\nvar usersBestSubscription = cioSettings.bestSubscription;\nvar aiBlocked = parseBool(cioSettings.aiBlocked);\nvar hasAiAssist = parseBool(cioSettings.hasAiAssist);\nvar lastActive = cioSettings.lastActive;\nvar signUpDate = cioSettings.signUpDate;\nvar subjectArea = cioSettings.subjectArea;\nvar role = cioSettings.role;\nvar primaryOccupation = cioSettings.primaryOccupation;\nvar usedLatex = cioSettings.usedLatex;\n\n\n!function(){var i=\"cioanalytics\", analytics=(window[i]=window[i]||[]);if(!analytics.initialize)if(analytics.invoked)window.console&&console.error&&console.error(\"Snippet included twice.\");else{analytics.invoked=!0;analytics.methods=[\"trackSubmit\",\"trackClick\",\"trackLink\",\"trackForm\",\"pageview\",\"identify\",\"reset\",\"group\",\"track\",\"ready\",\"alias\",\"debug\",\"page\",\"once\",\"off\",\"on\",\"addSourceMiddleware\",\"addIntegrationMiddleware\",\"setAnonymousId\",\"addDestinationMiddleware\"];analytics.factory=function(e){return function(){var t=Array.prototype.slice.call(arguments);t.unshift(e);analytics.push(t);return analytics}};for(var e=0;e\u003Canalytics.methods.length;e++){var key=analytics.methods[e];analytics[key]=analytics.factory(key)}analytics.load=function(key,e){var t=document.createElement(\"script\");t.type=\"text\u002Fjavascript\";t.async=!0;t.setAttribute('data-global-customerio-analytics-key', i);t.src=\"https:\u002F\u002Fcdp.customer.io\u002Fv1\u002Fanalytics-js\u002Fsnippet\u002F\" + key + \"\u002Fanalytics.min.js\";var n=document.getElementsByTagName(\"script\")[0];n.parentNode.insertBefore(t,n);analytics._writeKey=key;analytics._loadOptions=e};analytics.SNIPPET_VERSION=\"4.15.3\";\n\tanalytics.load(\n\t\twriteKey, \n\t\t{\n\t\t\tdisableClientPersistence: true,\n\t\t\t\"integrations\": {\n\t\t\t\t\"Customer.io In-App Plugin\": {\n\t\t\t\t\tsiteId\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t);\n\tif (analyticsId) {\n\t\tanalytics.setAnonymousId(analyticsId);\n\t};\n\t\n\tfunction addIfDefined(obj, key, value) {\n\t\tif (typeof value !== 'undefined') obj[key] = value;\n\t}\n\t\n\tvar identifyData = {overleafId: userId, lastActive, signUpDate};\n\taddIfDefined(identifyData, 'best-subscription-type', usersBestSubscription);\n\taddIfDefined(identifyData, 'aiBlocked', aiBlocked);\n\taddIfDefined(identifyData, 'hasAiAssist', hasAiAssist);\n\taddIfDefined(identifyData, 'subjectArea', subjectArea);\n\taddIfDefined(identifyData, 'role', role);\n\taddIfDefined(identifyData, 'primaryOccupation', primaryOccupation);\n\taddIfDefined(identifyData, 'usedLatex', usedLatex);\n\t\n\tanalytics.identify(analyticsId, identifyData);\n}}();\u003C\u002Fscript\u003E";
}
pug_html = pug_html + "\u003C\u002Fhtml\u003E";
    }.call(this, "Date" in locals_for_with ?
        locals_for_with.Date :
        typeof Date !== 'undefined' ? Date : undefined, "ExposedSettings" in locals_for_with ?
        locals_for_with.ExposedSettings :
        typeof ExposedSettings !== 'undefined' ? ExposedSettings : undefined, "Object" in locals_for_with ?
        locals_for_with.Object :
        typeof Object !== 'undefined' ? Object : undefined, "String" in locals_for_with ?
        locals_for_with.String :
        typeof String !== 'undefined' ? String : undefined, "aiBlocked" in locals_for_with ?
        locals_for_with.aiBlocked :
        typeof aiBlocked !== 'undefined' ? aiBlocked : undefined, "buildBaseAssetPath" in locals_for_with ?
        locals_for_with.buildBaseAssetPath :
        typeof buildBaseAssetPath !== 'undefined' ? buildBaseAssetPath : undefined, "buildCssPath" in locals_for_with ?
        locals_for_with.buildCssPath :
        typeof buildCssPath !== 'undefined' ? buildCssPath : undefined, "buildImgPath" in locals_for_with ?
        locals_for_with.buildImgPath :
        typeof buildImgPath !== 'undefined' ? buildImgPath : undefined, "buildJsPath" in locals_for_with ?
        locals_for_with.buildJsPath :
        typeof buildJsPath !== 'undefined' ? buildJsPath : undefined, "canDisplayAdminMenu" in locals_for_with ?
        locals_for_with.canDisplayAdminMenu :
        typeof canDisplayAdminMenu !== 'undefined' ? canDisplayAdminMenu : undefined, "canDisplayAdminRedirect" in locals_for_with ?
        locals_for_with.canDisplayAdminRedirect :
        typeof canDisplayAdminRedirect !== 'undefined' ? canDisplayAdminRedirect : undefined, "canDisplayProjectUrlLookup" in locals_for_with ?
        locals_for_with.canDisplayProjectUrlLookup :
        typeof canDisplayProjectUrlLookup !== 'undefined' ? canDisplayProjectUrlLookup : undefined, "canDisplayScriptLogMenu" in locals_for_with ?
        locals_for_with.canDisplayScriptLogMenu :
        typeof canDisplayScriptLogMenu !== 'undefined' ? canDisplayScriptLogMenu : undefined, "canDisplaySplitTestMenu" in locals_for_with ?
        locals_for_with.canDisplaySplitTestMenu :
        typeof canDisplaySplitTestMenu !== 'undefined' ? canDisplaySplitTestMenu : undefined, "canDisplaySurveyMenu" in locals_for_with ?
        locals_for_with.canDisplaySurveyMenu :
        typeof canDisplaySurveyMenu !== 'undefined' ? canDisplaySurveyMenu : undefined, "canRedirectToAdminDomain" in locals_for_with ?
        locals_for_with.canRedirectToAdminDomain :
        typeof canRedirectToAdminDomain !== 'undefined' ? canRedirectToAdminDomain : undefined, "csrfToken" in locals_for_with ?
        locals_for_with.csrfToken :
        typeof csrfToken !== 'undefined' ? csrfToken : undefined, "currentLngCode" in locals_for_with ?
        locals_for_with.currentLngCode :
        typeof currentLngCode !== 'undefined' ? currentLngCode : undefined, "currentUrl" in locals_for_with ?
        locals_for_with.currentUrl :
        typeof currentUrl !== 'undefined' ? currentUrl : undefined, "currentUrlWithQueryParams" in locals_for_with ?
        locals_for_with.currentUrlWithQueryParams :
        typeof currentUrlWithQueryParams !== 'undefined' ? currentUrlWithQueryParams : undefined, "customerIoEnabled" in locals_for_with ?
        locals_for_with.customerIoEnabled :
        typeof customerIoEnabled !== 'undefined' ? customerIoEnabled : undefined, "deferScripts" in locals_for_with ?
        locals_for_with.deferScripts :
        typeof deferScripts !== 'undefined' ? deferScripts : undefined, "dictionariesRoot" in locals_for_with ?
        locals_for_with.dictionariesRoot :
        typeof dictionariesRoot !== 'undefined' ? dictionariesRoot : undefined, "enableUpgradeButton" in locals_for_with ?
        locals_for_with.enableUpgradeButton :
        typeof enableUpgradeButton !== 'undefined' ? enableUpgradeButton : undefined, "entrypoint" in locals_for_with ?
        locals_for_with.entrypoint :
        typeof entrypoint !== 'undefined' ? entrypoint : undefined, "entrypointScripts" in locals_for_with ?
        locals_for_with.entrypointScripts :
        typeof entrypointScripts !== 'undefined' ? entrypointScripts : undefined, "entrypointStyles" in locals_for_with ?
        locals_for_with.entrypointStyles :
        typeof entrypointStyles !== 'undefined' ? entrypointStyles : undefined, "fixedSizeDocument" in locals_for_with ?
        locals_for_with.fixedSizeDocument :
        typeof fixedSizeDocument !== 'undefined' ? fixedSizeDocument : undefined, "getLoggedInUserId" in locals_for_with ?
        locals_for_with.getLoggedInUserId :
        typeof getLoggedInUserId !== 'undefined' ? getLoggedInUserId : undefined, "getSessionAnalyticsId" in locals_for_with ?
        locals_for_with.getSessionAnalyticsId :
        typeof getSessionAnalyticsId !== 'undefined' ? getSessionAnalyticsId : undefined, "getSessionUser" in locals_for_with ?
        locals_for_with.getSessionUser :
        typeof getSessionUser !== 'undefined' ? getSessionUser : undefined, "getUserEmail" in locals_for_with ?
        locals_for_with.getUserEmail :
        typeof getUserEmail !== 'undefined' ? getUserEmail : undefined, "hasAdminAccess" in locals_for_with ?
        locals_for_with.hasAdminAccess :
        typeof hasAdminAccess !== 'undefined' ? hasAdminAccess : undefined, "hasAdminCapability" in locals_for_with ?
        locals_for_with.hasAdminCapability :
        typeof hasAdminCapability !== 'undefined' ? hasAdminCapability : undefined, "hasAiAssist" in locals_for_with ?
        locals_for_with.hasAiAssist :
        typeof hasAiAssist !== 'undefined' ? hasAiAssist : undefined, "hasCustomLeftNav" in locals_for_with ?
        locals_for_with.hasCustomLeftNav :
        typeof hasCustomLeftNav !== 'undefined' ? hasCustomLeftNav : undefined, "hasFeature" in locals_for_with ?
        locals_for_with.hasFeature :
        typeof hasFeature !== 'undefined' ? hasFeature : undefined, "hideFatFooter" in locals_for_with ?
        locals_for_with.hideFatFooter :
        typeof hideFatFooter !== 'undefined' ? hideFatFooter : undefined, "isManagedAccount" in locals_for_with ?
        locals_for_with.isManagedAccount :
        typeof isManagedAccount !== 'undefined' ? isManagedAccount : undefined, "lastActive" in locals_for_with ?
        locals_for_with.lastActive :
        typeof lastActive !== 'undefined' ? lastActive : undefined, "mathJaxPath" in locals_for_with ?
        locals_for_with.mathJaxPath :
        typeof mathJaxPath !== 'undefined' ? mathJaxPath : undefined, "metadata" in locals_for_with ?
        locals_for_with.metadata :
        typeof metadata !== 'undefined' ? metadata : undefined, "moduleIncludes" in locals_for_with ?
        locals_for_with.moduleIncludes :
        typeof moduleIncludes !== 'undefined' ? moduleIncludes : undefined, "nav" in locals_for_with ?
        locals_for_with.nav :
        typeof nav !== 'undefined' ? nav : undefined, "newTemplateData" in locals_for_with ?
        locals_for_with.newTemplateData :
        typeof newTemplateData !== 'undefined' ? newTemplateData : undefined, "primaryOccupation" in locals_for_with ?
        locals_for_with.primaryOccupation :
        typeof primaryOccupation !== 'undefined' ? primaryOccupation : undefined, "projectDashboardReact" in locals_for_with ?
        locals_for_with.projectDashboardReact :
        typeof projectDashboardReact !== 'undefined' ? projectDashboardReact : undefined, "role" in locals_for_with ?
        locals_for_with.role :
        typeof role !== 'undefined' ? role : undefined, "scriptNonce" in locals_for_with ?
        locals_for_with.scriptNonce :
        typeof scriptNonce !== 'undefined' ? scriptNonce : undefined, "settings" in locals_for_with ?
        locals_for_with.settings :
        typeof settings !== 'undefined' ? settings : undefined, "sharedProjectData" in locals_for_with ?
        locals_for_with.sharedProjectData :
        typeof sharedProjectData !== 'undefined' ? sharedProjectData : undefined, "showLanguagePicker" in locals_for_with ?
        locals_for_with.showLanguagePicker :
        typeof showLanguagePicker !== 'undefined' ? showLanguagePicker : undefined, "showThinFooter" in locals_for_with ?
        locals_for_with.showThinFooter :
        typeof showThinFooter !== 'undefined' ? showThinFooter : undefined, "signUpDate" in locals_for_with ?
        locals_for_with.signUpDate :
        typeof signUpDate !== 'undefined' ? signUpDate : undefined, "splitTestInfo" in locals_for_with ?
        locals_for_with.splitTestInfo :
        typeof splitTestInfo !== 'undefined' ? splitTestInfo : undefined, "splitTestVariants" in locals_for_with ?
        locals_for_with.splitTestVariants :
        typeof splitTestVariants !== 'undefined' ? splitTestVariants : undefined, "subjectArea" in locals_for_with ?
        locals_for_with.subjectArea :
        typeof subjectArea !== 'undefined' ? subjectArea : undefined, "suppressAnalytics" in locals_for_with ?
        locals_for_with.suppressAnalytics :
        typeof suppressAnalytics !== 'undefined' ? suppressAnalytics : undefined, "suppressFooter" in locals_for_with ?
        locals_for_with.suppressFooter :
        typeof suppressFooter !== 'undefined' ? suppressFooter : undefined, "suppressNavContentLinks" in locals_for_with ?
        locals_for_with.suppressNavContentLinks :
        typeof suppressNavContentLinks !== 'undefined' ? suppressNavContentLinks : undefined, "suppressNavbar" in locals_for_with ?
        locals_for_with.suppressNavbar :
        typeof suppressNavbar !== 'undefined' ? suppressNavbar : undefined, "suppressNavbarRight" in locals_for_with ?
        locals_for_with.suppressNavbarRight :
        typeof suppressNavbarRight !== 'undefined' ? suppressNavbarRight : undefined, "suppressPugCookieBanner" in locals_for_with ?
        locals_for_with.suppressPugCookieBanner :
        typeof suppressPugCookieBanner !== 'undefined' ? suppressPugCookieBanner : undefined, "suppressRelAlternateLinks" in locals_for_with ?
        locals_for_with.suppressRelAlternateLinks :
        typeof suppressRelAlternateLinks !== 'undefined' ? suppressRelAlternateLinks : undefined, "suppressSkipToContent" in locals_for_with ?
        locals_for_with.suppressSkipToContent :
        typeof suppressSkipToContent !== 'undefined' ? suppressSkipToContent : undefined, "title" in locals_for_with ?
        locals_for_with.title :
        typeof title !== 'undefined' ? title : undefined, "translate" in locals_for_with ?
        locals_for_with.translate :
        typeof translate !== 'undefined' ? translate : undefined, "usedLatex" in locals_for_with ?
        locals_for_with.usedLatex :
        typeof usedLatex !== 'undefined' ? usedLatex : undefined, "user" in locals_for_with ?
        locals_for_with.user :
        typeof user !== 'undefined' ? user : undefined, "userRestrictions" in locals_for_with ?
        locals_for_with.userRestrictions :
        typeof userRestrictions !== 'undefined' ? userRestrictions : undefined, "usersBestSubscription" in locals_for_with ?
        locals_for_with.usersBestSubscription :
        typeof usersBestSubscription !== 'undefined' ? usersBestSubscription : undefined, "websiteRedesignOverride" in locals_for_with ?
        locals_for_with.websiteRedesignOverride :
        typeof websiteRedesignOverride !== 'undefined' ? websiteRedesignOverride : undefined));
    ;;return pug_html;} module.exports = template;
