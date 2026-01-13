const Listing = require("../models/listing");

module.exports.index = async(req, res) => {
   const allListings = await Listing.find({});
   res.render("listings/index.ejs", {allListings})
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};

module.exports.createListing = async(req, res, next) => {
         let url = req.file.path;
         let filename = req.file.filename;
         const newListing = new Listing(req.body.listing);
         newListing.owner = req.user._id;
         newListing.image = {url, filename};
         await newListing.save();
         req.flash('success', 'Successfully created a new listing!');
         res.redirect('/listings');  
};

module.exports.editListing = async(req, res) => {
    const {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){   
        req.flash("error", "Listing you requested for does not exist!");    
        return res.redirect('/listings');   
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload/", "/upload/w_250/");
    res.render("listings/edit", {listing, originalImageUrl});
};

module.exports.updateListing = async(req, res) => {
    const { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing}, {new:true});
    if(typeof req.file !== 'undefined'){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url, filename};
    await listing.save();
    }
    req.flash("success", "Successfully updated the listing!");
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async(req, res) => {
    const {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
      if (!deletedListing) {
      req.flash("error", "Listing already deleted!");
      return res.redirect('/listings');
    }
    req.flash("success", "Successfully deleted the listing!");
    res.redirect('/listings');
};