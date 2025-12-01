const puppeteer = require('puppeteer');
const { readFileSync } = require('fs');
const { resolve } = require('path');
class Skeleton {
  constructor(options) {
    this.options = options;
  }

  async initialize() {
    this.browser = await puppeteer.launch({ headless: false });
  }

  async newPage() {
    const { device } = this.options;
    let page = await this.browser.newPage();
    await page.emulate(puppeteer.devices[device]);
    return page;
  }

  // 生成骨架屏代码
  async generateSkeleton() {
    // 1、打开一个新页面
    const page = await this.newPage();
    // 2、访问目标页面
    let response = await page.goto(this.options.origin, { waitUntil: 'networkidle2' });
    // 3、不成功则报错
    if (response && !response.ok()) {
      throw new Error(`${response.status} on ${url}`);
    }
    // 4、读取脚本内容，在无头浏览器中执行脚本
    const { defer = 5000 } = this.options;
    //  4.1 先读取内容
    const scriptContent = readFileSync(resolve(__dirname, 'skeletonScripts.js'), 'utf-8');
    // 4.2 插入脚本
    await page.addScriptTag({ content: scriptContent });
    // 4.3 等待一段时间，让脚本有机会加载完毕
    await new Promise((resolve) => setTimeout(resolve, defer));
    // 4.4 执行脚本，生成骨架屏代码
    await page.evaluate((options) => {
      Skeleton.genSkeleton(options);
    }, this.options);

    const { html, styles } = await page.evaluate(() => Skeleton.getHtmlAndStyle());
    let result = `
           <style>${styles.join('\n')}</style>
           ${html}
        `;
    return result;
  }

  async destroy() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
};

module.exports = Skeleton;