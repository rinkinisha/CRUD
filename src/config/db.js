import mongoose from 'mongoose'
const connDB = async ()=> {
    try{
await mongoose.connect(process.env.mongoURI)
console.log("mongoDB is connected")
    }catch(err){
console.log(err)
process.exit[1]
    }
}
export default connDB 