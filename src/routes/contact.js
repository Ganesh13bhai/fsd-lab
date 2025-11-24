const router = require('express').Router();
const Contact = require('../models/contact');
const asyncHandler = require('../middleware/asyncHandler');

// POST /api/contact
router.post('/', asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  const saved = await Contact.create({
    name,
    email,
    message
  });

  res.status(201).json({
    msg: "Message saved",
    id: saved._id
  });
}));

module.exports = router;
