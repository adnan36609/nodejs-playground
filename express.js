const express= require("express")

const app=express()
const port=8000

app.get("/", (req, res)=>{
    let data={
        name: "adnan",
        age: 22,
        college: "IIIT Bopal"
    }
    res.send(data)
})

app.get("/paneer", (req, res)=>{
    res.send("yes, we can serve paneer!")
})

app.post("/person", (req, res)=>{
    res.send(`data saved successfully`)
})

app.listen(port, ()=>{
    console.log(`server is listening on port ${port}`)
})