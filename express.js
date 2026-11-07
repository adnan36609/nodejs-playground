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

app.listen(port, ()=>{
    console.log(`server is listening on port ${port}`)
})