const Server = require('./Server');
const Skeleton = require('./Skeleton');
const { resolve } = require('path');
const { readFileSync, writeFileSync } = require('fs');

class SkeletonPlugin {
  constructor(options) {
    this.options = options;
  }
  apply(compiler) {
    compiler.hooks.done.tap('SkeletonPlugin', async () => {
      // 1、开启一个服务器
      this.server = new Server(this.options);
      await this.server.listen();
      // 2、启动一个无头浏览器
      this.skeleton = new Skeleton(this.options);
      await this.skeleton.initialize();
      // 3、生成骨架屏
      const resultHtml = await this.skeleton.generateSkeleton();
      // 4、写入到文件中
      const originPath = resolve(this.options.staticDir,'index.html');
      const originHTML = await readFileSync(originPath,'utf8');
      const finalHTML = originHTML.replace('<!-- shell-->',resultHtml);
      await writeFileSync(originPath,finalHTML);
      await this.skeleton.destroy();//再销毁无头浏览器
      //生成骨架屏内容
      await this.server.close();//完事后要关闭服务器
    });
  }
};

module.exports = SkeletonPlugin;