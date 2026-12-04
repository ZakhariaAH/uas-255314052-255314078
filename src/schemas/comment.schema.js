const Joi = require('joi');

const createCommentSchema = Joi.object({
  content: Joi.string().trim().max(1000).required()
});

module.exports = { createCommentSchema };