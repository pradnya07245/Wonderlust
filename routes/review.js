const express = require('express');
const router = express.Router({mergeParams: true});
const Listing = require('../models/listing');
const Review = require('../models/review');
const wrapAsync = require("../utils/wrapAsync.js"); 
const ExpressError = require('../utils/ExpressError.js');
const { validateReview } = require('../middleware.js');
const { isLoggedIn, isReviewAuthor } = require('../middleware.js');
const multer = require("multer");
const upload = multer();

const reviewControllers = require('../controllers/review.js');

//POST Review Route

router.post(
    '/',
    upload.none(),
    isLoggedIn,
    validateReview,
    wrapAsync(reviewControllers.createReview));

//Delete Review Route
router.delete(
    '/:reviewId',
    isLoggedIn, 
    isReviewAuthor,
    wrapAsync(reviewControllers.deleteReview));

module.exports = router;