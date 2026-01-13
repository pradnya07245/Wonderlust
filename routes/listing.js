const express = require('express');
const router = express.Router({mergeParams: true});
const Listing = require('../models/listing.js');
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require('../utils/ExpressError.js');
const multer = require("multer");
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage });
const { validateCreateListing, validateUpdateListing } = require('../middleware.js');
const { isLoggedIn, isOwner } = require('../middleware.js');


const listingControllers = require('../controllers/listing.js');
// const validateListing = (req, res, next) => {
//       if (!req.body.listing) {
//       throw new ExpressError(400, "Listing data is missing");
//      }

//     const {error} = listingSchema.validate(req.body.listing);
//     if(error){
//         let errMsg = error.details.map(el => el.message).join(',');
//         throw new ExpressError(400, errMsg);
//     }else{
//     next();
//     }
// };

router.route('/')
.get(wrapAsync(listingControllers.index))
.post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateCreateListing, 
    wrapAsync(listingControllers.createListing)
);

//New Route
router.get("/new", isLoggedIn, listingControllers.renderNewForm);

router.route('/:id')
.get(
    wrapAsync(async(req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({
      path:"reviews",
      populate:{ 
        path:"author"
      },
    })
    .populate("owner");
    if(!listing){   
        req.flash("error", "Listing you requested for does not exist!"); 
        return res.redirect('/listings');   
    }
    console.log(listing);
    res.render("listings/show.ejs", {listing});
}))

.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateUpdateListing,
    wrapAsync(listingControllers.updateListing)
  )
.delete(isLoggedIn, isOwner, wrapAsync(listingControllers.deleteListing));


//Edit Route
router.get('/:id/edit', isLoggedIn,isOwner,wrapAsync(listingControllers.editListing ));


module.exports = router;