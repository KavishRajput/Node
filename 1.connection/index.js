// npm init -y 
// npm i mongodb
const {MongoClient}=require("mongodb");
const uri="mongodb://127.0.0.1:27017/";
const client=new MongoClient(uri);

const main=async()=>{
    try{
        await client.connect();
        const database=client.db("todo");
        const collection=database.collection("addtodo");
        const data=await collection.find().toArray();
        console.log(data);
        return data;
    }
    catch(error){
        console.log("error in main function in index.js",error);
    }
    finally{
        await client.close();
    }
}
main();
