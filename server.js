import express from "express";
import connDB from "./src/config/db";

const app=express();
const Port=3000

connDB()

app.get("/" , (req , res)=>{
res.send("Ban gya API")
})

app.listen(Port,()=>{
console.log("Server is runnig")
})