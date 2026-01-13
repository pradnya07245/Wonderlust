const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const passport = require("passport");
const User = require("../models/user");
const { saveRedirectUrl } = require("../middleware.js");
const userControllers = require("../controllers/users.js");
const wrapAsync = require("../utils/wrapAsync.js");

/* ===================== SIGNUP ===================== */
router
  .route("/signup")
  .get(userControllers.renderSignupForm)
  .post(wrapAsync(userControllers.signup));

/* ===================== LOGIN ===================== */
router
  .route("/login")
  .get(userControllers.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userControllers.login
  );

/* ===================== LOGOUT ===================== */
router.get("/logout", userControllers.logout);

module.exports = router;
