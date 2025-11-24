const router = require('express').Router();
const auth = require('../middleware/auth');

router.get('/dashboard', auth, (req, res) => {
  res.json({
    msg: "Welcome to the protected dashboard",
    user: req.user
  });
});

module.exports = router;
