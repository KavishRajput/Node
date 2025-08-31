/*
    npm init -y
    npm i express 
    create a file app.js
*/
const express = require("express")
const app = express();

const PORT = process.env.PORT||5000;

app.get("/",(req,res)=>{
    res.send("Hii i'm Live");
})

const start = async ()=>{
    try{
        app.listen(PORT,()=>{
            console.log( `PORT ${PORT} is Connected`)
        })
    }
    catch(error){
        console.log(error)
    }
}

start();
