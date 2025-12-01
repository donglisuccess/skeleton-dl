let express = require('express');
let http = require('http');

class Server {
  constructor(options) {
    this.options = options;
  }
  async listen() {
    const app = this.app = express();
    //使用一个静态文件中间件 用来让客户端可以访问staticDir里的文件
    app.use(express.static(this.options.staticDir));
    this.httpServer = http.createServer(app);
    return new Promise((resolve) => {
      this.httpServer.listen(this.options.port, () => {
        console.log(`Server is listening on port ${this.options.port}`);
        resolve();
      })
    })
  }

  async close() {
    return new Promise((resolve, reject) => {
      this.httpServer.close(() => {
        console.log('Server is closed');
        resolve();
      })
    })
  }
}

module.exports = Server;