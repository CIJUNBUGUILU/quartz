var SK_BACK_TO_TOP_JS = [
  "(function () {",
  "  if (window.__skBackToTopInit) return;",
  "  window.__skBackToTopInit = true;",
  "  function init() {",
  "    if (document.querySelector('.sk-back-to-top')) return;",
  "    var btn = document.createElement('button');",
  "    btn.className = 'sk-back-to-top';",
  "    btn.setAttribute('aria-label', '\\u56de\\u5230\\u9876\\u90e8');",
  "    btn.innerHTML = '\\u2191';",
  "    document.body.appendChild(btn);",
  "    function onScroll() {",
  "      if (window.scrollY > 300) { btn.classList.add('sk-visible'); }",
  "      else { btn.classList.remove('sk-visible'); }",
  "    }",
  "    window.addEventListener('scroll', onScroll, { passive: true });",
  "    onScroll();",
  "    btn.addEventListener('click', function () {",
  "      window.scrollTo({ top: 0, behavior: 'smooth' });",
  "    });",
  "  }",
  "  init();",
  "  document.addEventListener('nav', function () { setTimeout(init, 50); });",
  "})();"
].join("\\n");

var ScrollEnhancements = function () {
  var Component = function () { return null; };
  Component.afterDOMLoaded = SK_BACK_TO_TOP_JS;
  return Component;
};
ScrollEnhancements.afterDOMLoaded = SK_BACK_TO_TOP_JS;

export { ScrollEnhancements };
