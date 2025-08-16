"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocketServer({ port: 3000 });
//event handler... similar to app.get("/",function(req,res){})
wss.on("connection", function (socket) {
    console.log("user connected");
    // setInterval(()=>{
    //     socket.send("Current price of solana is " + Math.random());
    // },500)
    socket.on("message", (e) => {
        if (e.toString() === "ping") {
            socket.send("pong");
        }
        ;
    });
});
