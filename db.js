const mongoose= require("mongoose")

//mongodb connection url
const mongoUrl= /*process.env.MONGO_URL ||*/ process.env.MONGOURL_LOCAL

//setup mongodb connection
mongoose.connect(mongoUrl)

//get default connection
//mongoose maintains a default object representing a MongoDB connection
const db=mongoose.connection;

//define event listeners
//connected, disconnected, error
db.on("connected", ()=>{
    console.log("Connected to mongoDB server")
})
db.on("disconnected", ()=>{
    console.log("Disconnected to mongoDB server")
})
db.on("error", (error)=>{
    console.log("error connecting to mongoDB server", error)
})

//export the database connetion
module.exports=db

