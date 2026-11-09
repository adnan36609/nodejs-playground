const express = require("express");
const router = express.Router();
const person = require("../models/person");

//person endpoint
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new person(data);
    const result = await newPerson.save();

    console.log(`data saved`);
    res.status(200).json(result);
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "internal server error" });
  }
});

//get method to get the person
router.get("/", async (req, res) => {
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
    res.status(200).json({message: "person removed successfylly"});
  } catch (e) {
    console.log("error: ", e);
    res.status(500).json({ error: "internal server error" });
  }
});

module.exports = router;
