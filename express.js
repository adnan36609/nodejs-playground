require("dotenv").config();

const express = require("express");

const app = express();
const port = process.env.PORT || 8000;

const db = require("./db");

app.use(express.json())

//authentication using passport as a middleware
const passport = require("./auth");
app.use(passport.initialize());

//MIDDLEWARE FUNCTION:
const logs = (req, res, next) => {
  console.log(
    `At [${new Date().toLocaleString()}], request was made to: ${req.originalUrl}`,
  );
  next(); //move on to next phase
};
app.use(logs); //tells the express to use this middleware(logs), for all routes



const localAuthMiddleware=passport.authenticate("local", {session: false})
//base url
app.get("/", (req, res) => {
  let data = {
    name: "adnan",
    age: 22,
    college: "IIIT Bhopal",
  };
  // res.send(data)
  res.send(`welcome to the server`);
});

//EXPRESS ROUTER:
//import the router files
const personRoutes = require("./routes/person.routes");
const menuRoutes = require("./routes/menu.routes");

//use the routers
app.use("/person", personRoutes);
app.use("/menu", menuRoutes);

//sample
app.get("/paneer", (req, res) => {
  res.send("yes, we can serve paneer!");
});

app.listen(port, () => {
  console.log(`server is listening on port ${port}`);
});
