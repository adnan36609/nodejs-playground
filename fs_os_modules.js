let fs = require("fs");
let os = require("os");

let user = os.platform();
console.log(user);

fs.appendFile("greeting.txt", "hi " + user.username + " ! \n", () => {
  console.log("file created!");
});
