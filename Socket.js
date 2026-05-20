import { Server } from "socket.io";

let io;

const initSocket = (server) => {

    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {
        console.log("✅ User Connected:", socket.id);
    });

};

const getIO = () => {
    return io;
};

export { initSocket, getIO };