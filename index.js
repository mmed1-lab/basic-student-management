const Server = require('./src/Server');

function start() {
    const server = new Server();
    server.start();
}

function main() {
    start();
}

main();