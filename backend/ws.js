const socketio = require("socket.io");

let io = null;

module.exports = function(server) {
    io = socketio(server, {
        cors: {
            origin: "*"
        }
    });

    io.on("connection", (socket) => {
        console.log("Client connecté !");

        socket.on("disconnect", () => {
            console.log("Client déconnecté");
        });
    });
};

module.exports.io = () => io;
