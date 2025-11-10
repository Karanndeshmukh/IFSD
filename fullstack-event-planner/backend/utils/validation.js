const Joi = require('joi');

const authSchema = {
  signup: Joi.object({
    name: Joi.string().trim().min(2).max(50).required()
      .messages({
        'string.min': 'Name must be at least 2 characters long',
        'string.max': 'Name cannot exceed 50 characters'
      }),
    email: Joi.string().email().required()
      .messages({
        'string.email': 'Please enter a valid email address'
      }),
    password: Joi.string().min(6).required()
      .messages({
        'string.min': 'Password must be at least 6 characters long'
      })
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  })
};

const eventSchema = {
  create: Joi.object({
    title: Joi.string().trim().min(3).max(100).required()
      .messages({
        'string.min': 'Title must be at least 3 characters long',
        'string.max': 'Title cannot exceed 100 characters'
      }),
    description: Joi.string().trim().max(1000).allow('').optional(),
    date: Joi.date().greater('now').required()
      .messages({
        'date.greater': 'Event date must be in the future'
      }),
    location: Joi.string().trim().max(200).allow('').optional()
  }),

  update: Joi.object({
    title: Joi.string().trim().min(3).max(100).optional(),
    description: Joi.string().trim().max(1000).allow('').optional(),
    date: Joi.date().greater('now').optional(),
    location: Joi.string().trim().max(200).allow('').optional()
  })
};

module.exports = {
  authSchema,
  eventSchema
};