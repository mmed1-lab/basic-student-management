const express = require('express');
const studentRouter = require('./routers/student.router');

class Server {

    constructor(port = 3000) {
        this.port = port;
        this.app = express();
        this.config();
        this.routes();
    }

    config() {
        this.app.use(express.static('public'));
        this.app.use(express.json());
    }

    routes() {
        this.app.use('/api/students', studentRouter);
    }

    start(callback = () => console.log(`Server is up on port ${this.port}...`)) {
        this.app.listen(this.port, callback);
    }
}

module.exports = Server;