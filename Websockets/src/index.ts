import { WebSocketServer } from "ws";

const wss = new WebSocketServer({port: 3000});

//event handler... similar to app.get("/",function(req,res){})
wss.on("connection",function(socket){

    console.log("user connected")
    // setInterval(()=>{
    //     socket.send("Current price of solana is " + Math.random());
    // },500)

    socket.on("message", (e) => {
        if(e.toString() === "ping"){
            socket.send("pong");

        };
    })
})