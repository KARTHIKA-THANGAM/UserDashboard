const Joi = require('joi');

const geoSchema = Joi.object({
  lat: Joi.string().allow('', null),
  lng: Joi.string().allow('', null)
});

const addressSchema = Joi.object({
  city: Joi.string().allow('', null),
  zipcode: Joi.string().allow('', null),
  geo: geoSchema.optional()
});

const companySchema = Joi.object({
  name: Joi.string().allow('', null)
});

const baseSchema = Joi.object({
  name: Joi.string().min(1).required(),
  username: Joi.string().allow('', null),
  email: Joi.string().email().required(),
  phone: Joi.string().allow('', null),
  company: companySchema.optional(),
  address: addressSchema.optional()
});

function validateUser(payload, options = {}) {
  if(options.allowPartial){
    return baseSchema.fork(Object.keys(baseSchema.describe().keys), (schema) => schema.optional()).validateAsync(payload);
  }
  return baseSchema.validateAsync(payload);
}

module.exports = { validateUser };
