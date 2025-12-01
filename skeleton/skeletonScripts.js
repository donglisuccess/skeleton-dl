window.Skeleton = (function () {
  const SMALLEST_BASE64 =
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const CLASS_NAME_PREFIX = 'sk-';
  const $$ = document.querySelectorAll.bind(document);
  const REMOVE_TAGS = ['title', 'meta', 'style', 'script'];
  const styleCache = new Map();

  function buttonHandler(element, options = {}) {
    const className = CLASS_NAME_PREFIX + 'button'; // sk-button
    const color = options.color || '#eee';
    const rule = `{
      color:${color} !important;
      background:${color} !important;
      border:none !important;
      box-shadow:none !important;
    }`;
    addStyle(`.${className}`, rule);
    element.classList.add(className);
  }

  function imageHandler(element, options = {}) {
    const { width, height } = element.getBoundingClientRect();
    const attrs = {
      width,
      height,
      src: SMALLEST_BASE64
    };
    setAttributes(element, attrs);
    const className = CLASS_NAME_PREFIX + 'image'; // sk-image
    const color = options.color || '#eee';
    const rule = `{
      background:${color} !important;
      background-size: cover !important;
    }`;
    addStyle(`.${className}`, rule);
    element.classList.add(className);
  }

  // ✅ 新增：文字骨架处理
  function textHandler(element, options = {}) {
    const className = CLASS_NAME_PREFIX + 'text'; // sk-text
    const color = options.color || '#eee';
    const rule = `{
      color: transparent !important;         /* 隐藏文字本身 */
      background:${color} !important;        /* 灰色背景作为骨架条 */
      border-radius: 4px !important;
      /* inline 元素可能需要变成 inline-block 才能撑出背景 */
      display: inline-block !important;
    }`;
    addStyle(`.${className}`, rule);
    element.classList.add(className);
  }

  function setAttributes(element, attrs) {
    Object.keys(attrs).forEach((key) => element.setAttribute(key, attrs[key]));
  }

  function addStyle(selector, rule) {
    // 一个 selector 只生成一次
    if (!styleCache.has(selector)) {
      styleCache.set(selector, rule);
    }
  }

  // 转换原始元素为骨架 DOM 元素
  function genSkeleton(options = {}) {
    const rootElement = document.documentElement;

    (function traverse(opts) {
      const { button = {}, image = {}, text = {} } = opts;
      const buttons = [];
      const images = [];
      const texts = []; // ✅ 新增：所有的“文字元素”

      (function preTraverse(element) {
        // 先遍历子节点
        if (element.children && element.children.length > 0) {
          Array.from(element.children).forEach((child) => preTraverse(child));
        }

        const tag = element.tagName;

        if (tag === 'BUTTON') {
          buttons.push(element);
        } else if (tag === 'IMG') {
          images.push(element);
        } else {
          // ✅ 文本处理逻辑：
          // 只处理“叶子元素里有纯文本”的情况，避免给大容器加 skeleton
          const hasElementChildren =
            element.children && element.children.length > 0;

          // 是否存在非空文本节点
          const hasTextNode = Array.from(element.childNodes || []).some(
            (node) =>
              node.nodeType === Node.TEXT_NODE &&
              node.textContent &&
              node.textContent.trim() !== ''
          );

          if (!hasElementChildren && hasTextNode) {
            texts.push(element);
          }
        }
      })(rootElement);

      // 分别处理
      buttons.forEach((item) => buttonHandler(item, button));
      images.forEach((item) => imageHandler(item, image));
      texts.forEach((item) => textHandler(item, text));
    })(options);

    // 生成 style 内容
    let rules = '';
    for (const [selector, rule] of styleCache) {
      // .sk-image { ... }
      // .sk-button { ... }
      // .sk-text { ... }
      rules += `${selector} ${rule}\n`;
    }

    const styleElement = document.createElement('style');
    styleElement.innerHTML = rules;
    document.head.appendChild(styleElement);
  }

  // 获得骨架 DOM 元素的 HTML 字符串和样式 style
  function getHtmlAndStyle() {
    const styles = Array.from($$('style')).map(
      (style) => style.innerHTML || style.innerText
    );
    Array.from($$(REMOVE_TAGS.join(','))).forEach((element) =>
      element.parentNode.removeChild(element)
    );
    const html = document.body.innerHTML;
    return { html, styles };
  }

  return { genSkeleton, getHtmlAndStyle };
})();
