const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

//define person schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  work: {
    type: String,
    enum: ["chef", "waiter", "manager"],
    required: true,
  },
  mobile: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  address: {
    type: String,
  },
  salary: {
    type: Number,
    required: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

//implementing encryption using bcrypt
personSchema.pre("save", async (next) => {
  const person = this;

  //hash the password only if its new or being modified
  if (!person.isModified("password")) return next();
  try {
    //create salt for adding
    const salt = await bcrypt.genSalt(10);
    //generate hashed password with the plain password and the salt using hashing
    const hashedPassword = await bcrypt.hash(person.password, salt);
    //override the plain password with new password
    person.password = hashedPassword;

    next();
  } catch (e) {
    return next(e);
  }
});

personSchema.methods.comparePassword = async (candidatePassword) => {
  try {
    const isMatch = await bcrypt.compare(candidatePassword, this.password);
    return isMatch;
  } catch (e) {
    throw e;
  }
};

//create person model
const person = mongoose.model("person", personSchema);

module.exports = person;
