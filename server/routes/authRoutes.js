const express=require('express');
const { signup, login, logout } = require('../controllers/authController');
const protectRoute = require('../middleware/protectRoute');

const router=express.Router();

router.post('/signup',signup);
router.post('/login',login);
router.post('/logout',logout);

router.get('/me',protectRoute,(req,res)=>{
    res.status(200).json(req.user);
});

module.exports=router;

