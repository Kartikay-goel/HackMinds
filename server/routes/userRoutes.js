const express= require('express');
const router=express.Router();
const { updateProfile } = require('../controllers/userController');
const protectRoute = require('../middleware/protectRoute');

router.put('/profile', protectRoute,updateProfile);

module.exports= router;
