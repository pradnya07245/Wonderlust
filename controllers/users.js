const User = require("../models/user.js");
const crypto = require("crypto");

// ------------------- SIGNUP -------------------
// Render signup form
module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup");
};

// Signup controller
module.exports.signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const newUser = new User({ username, email });

    const registeredUser = await User.register(newUser, password);

    // Wrap req.login in a Promise to avoid "next is not a function"
    await new Promise((resolve, reject) => {
      req.login(registeredUser, (err) => {
        if (err) return reject(err);
        resolve();
      });
    });

    req.flash("success", "Welcome to Wanderlust!");
    res.redirect("/listings");

  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

// ------------------- LOGIN -------------------
// Render login form
module.exports.renderLoginForm = (req, res) => {
  res.render("users/login");
};

// Login success
module.exports.login = (req, res) => {
  req.flash("success", "Welcome back to Wanderlust!");
  const redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

// ------------------- LOGOUT -------------------
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  });
};

