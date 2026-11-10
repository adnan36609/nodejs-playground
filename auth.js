//authentication using passport as a middleware
const passport = require("passport");
const localStrategy = require("passport-local");
const person = require("./models/person");


passport.use(
  new localStrategy(async (username, password, done) => {
    try {
      const user = await person.findOne({ username: username });

      if (!user) {
        return done(null, false, { message: "incorrect username" });
      }

      const isPasswordMatch =await user.comparePassword(password);
      if (isPasswordMatch) {
        return done(null, user);
      } else {
        return done(null, false, { message: "incorrect password" });
      }
    } catch (e) {
      return done(e);
    }
  }),
);

module.exports=passport;