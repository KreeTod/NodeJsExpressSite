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
    Get_fun_output();
    responce.status(200).send("Transmitting is Done");
    console.log("Worked - /api/funny_text_notworking_buttons ");
})

app.put("/api/create_an_order", (request, responce) =>{
    responce.status(200).send("Something created succsesfully");
    console.log("Imagine as if u put something in json file");
})


app.use((request, responce) =>{
    responce.sendFile(__dirname + "/views/wrongaddress.html");
})

app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`)
})





function Get_fun_output(){
    for (const item of funny_output){
        console.log(item.text)
    }
    return 0
}