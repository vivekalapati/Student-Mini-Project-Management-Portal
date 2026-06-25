const { validationResult } = require('express-validator');

// Extracts express-validator errors and returns a 422 if any
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => e.msg).join(', ');
    return res.status(422).json({ success: false, message: messages, errors: errors.array() });
  }
  next();
}

module.exports = validate;
