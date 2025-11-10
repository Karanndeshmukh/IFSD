const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      const { error } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          message: error.details[0].message
        });
      }
      next();
    } catch (err) {
      return res.status(400).json({
        message: 'Invalid request data'
      });
    }
  };
};

module.exports = validateRequest;