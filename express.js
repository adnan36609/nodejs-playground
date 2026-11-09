const express = require("express");

const app = express();
const port = process.env.PORT || 8000;

const db = require("./db");

const person = require("./models/person");
const menu = require("./models/menu");

const bodyParser = require("body-parser");
app.use(bodyParser.json());

//base url
app.get("/", (req, res) => {
  let data = {
    name: "adnan",
    age: 22,
    college: "IIIT Bopal",
  };
  // res.send(data)
  res.send(`welcome to the server`);
});




//EXPRESS ROUTER:
//import the router files
const personRoutes=require("./routes/person.routes")
const menuRoutes=require("./routes/menu.routes")

//use the routers
app.use("/person", personRoutes);
app.use("/menu", menuRoutes)

//sample
app.get("/paneer", (req, res) => {
  res.send("yes, we can serve paneer!");
});

app.listen(port, () => {
  console.log(`server is listening on port ${port}`);
});
