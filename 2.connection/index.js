// npm init -y
// npm i mongodb
// npm i moongoose
const mongoose = require("mongoose");
const uri = "mongodb://127.0.0.1:27017/todo";
mongoose.connect(uri);
// create schema
const todoschema = new mongoose.Schema({
    task:String
});
// create model
const todomodel = mongoose.model("addtodo", todoschema); //we have to pass collection name and schema
const main=async()=>{
    try{
        const data = await todomodel.find();
        console.log(data)
    }
    catch(error)
    {
        console.log(error);
    }
    finally{
        await mongoose.disconnect();
    }
};
    main();
