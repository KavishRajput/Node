// npm init -y
// npm i mongodb
// npm i nodemon
// npm i express
const express=require('express');
const app=express();
const PORT=import.meta.env.Port;
app.get("/",(req,res)=>{
    res.send("Hello World");
})
const start =async()=>{
    try{
        app.listen(PORT,()=>{
            console.log(`Port ${PORT} is Connected Sucessfully`)
    })
    }
    catch(error){
        console.log(error);
    }
}
start();