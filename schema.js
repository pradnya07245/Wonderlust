const Joi = require('joi');
const listing = require('./models/listing');
const review = require('./models/review');

module.exports.createListingSchema=Joi.object({
    listing :Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        price:Joi.number().required(),
        location:Joi.string().required(),
        country:Joi.string().required(),
        image: Joi.any().optional()

    }).required()
});

module.exports.updateListingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string(),
    description: Joi.string(),
    price: Joi.number(),
    location: Joi.string(),
    country: Joi.string(),
    image: Joi.any().optional()
  })
  .min(1) // 🔥 at least ONE field must be updated
  .required()
});


module.exports.reviewSchema =Joi.object({
    review:Joi.object({
      rating:Joi.number().required().min(1).max(5),
      comment:Joi.string().required(),
    }).required(),
});