const express = require("express");
const router = express.Router();
const person = require("../models/person");
const { jwtAuthMiddleware, generateToken } = require("../jwt");

//login route for jwt:
router.post("/login", async (req, res) => {
  try {
    //extract the username and password from request body
    const { username, password } = req.body;

    //find user by username
    const user = await person.findOne({ username: username });

    //if user doesn't exist or password doesnt match, return error
    if (!user || !user.comparePassword(password)) {
      return res.status(401).json({ error: "invalid username or password" });
    }

    //generate token
    const payload = {
      id: user.id,
      username: user.username,
    };

    const token = generateToken(payload);

    //return token as response
    res.json({ token });
  } catch (e) {
    console.log("error : ", e);
    res.status(500).json({ message: "internal server error" });
  }
});

//profile route
router.get("/profile", jwtAuthMiddleware, async (req, res) => {
  try {
    const userData = req.user_payload;
    console.log("user data : ", userData);

    const userId = userData.id;
    const user = await person.findById(userId);

    res.status(200).json(user);
  } catch (e) {
    console.log("error", e);
    res.status(500).json({ message: "internal server error" });
  }
});

//person endpoint
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new person(data);
    const result = await newPerson.save();

    console.log(`data saved`);

    const payload = {
      id: result.id,
      username: result.username,
    };

    const token = generateToken(payload);
    console.log("token is: ", token);

    res.status(200).json({ result: result, token: token });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "internal server error" });
  }
});

//get method to get the person
router.get("/", jwtAuthMiddleware, async (req, res) => {
  try {
    const data = await person.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (e) {
    console.log("error: ", e);
    res.status(500).json({ error: "internal server error" });
  }
});

router.get("/:work", async (req, res) => {
  try {
    const work = req.params.work;
    if (work == "chef" || work == "waiter" || work == "manager") {
      const result = await person.find({ work: work });
      console.log("response fetched");
      res.status(200).json(result);
    } else {
      res.status(404).json({ error: "invalid work or profession" });
    }
  } catch (e) {
    console.log("error: ", e);
    res.status(500).json({ error: "internal server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const personId = req.params.id;
    const updatedPersonData = req.body;

    const result = await person.findByIdAndUpdate(personId, updatedPersonData, {
      new: true,
      runValidators: true,
    });

    if (!result) {
      console.log("no record found");
      return res.status(404).json({ error: "person not found" });
    }

    console.log(`data updates`);
    res.status(200).json(result);
  } catch (e) {
    console.log("error: ", e);
    res.status(500).json({ error: "internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const personId = req.params.id;
    const result = await person.findByIdAndDelete(personId);
    if (!result) {
      console.log("no record found");
      return res.status(404).json({ error: "person not found" });
    }

    console.log(`data deleted`);
    res.status(200).json({ message: "person removed successfylly" });
  } catch (e) {
    console.log("error: ", e);
    res.status(500).json({ error: "internal server error" });
  }
});

module.exports = router;
