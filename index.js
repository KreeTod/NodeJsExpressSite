const express = require("express");
let app = express();
const fs = require("fs")

const PORT = 3000 

const funny_output = JSON.parse(fs.readFileSync(__dirname + "/backend_storage/funny_output.json", "utf-8"))

app.use(express.static(__dirname + "/public"))

app.use((request, responce, next) => {
    console.log("Podklyuchenie")
    next()
})

app.get("/", (request, responce) =>{
    //responce.sendFile(__dirname + "/views/main.html");
    responce.status(228).sendFile(__dirname + "/views/main.html")
//    responce.statusMessage()
});

app.get("/order", (request, responce)=>{
    responce.status(200).sendFile(__dirname + "/views/order.html")
    console.log("some one here for order")
})

app.get("/about", (request, responce) =>{
    responce.sendFile(__dirname + "/views/inamedthisfileandwhatugonnadoaboutit.html");
})

app.get("/api/funny_text_notworking_buttons", (request, responce) =>{
    responce.status(200).get("No No No No No No No No No No No No No No No No No No No")
    console.log("fku")
})


app.use((request, responce) =>{
    responce.sendFile(__dirname + "/views/wrongaddress.html");
})

app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`)
})