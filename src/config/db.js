import mongoose from 'mongoose'
const connDB = async ()=> {
    try{
await mongoose.connect("")
console.log("mongoDB is connected")
    }catch(err){
console.log(err)
    }
}