const User = require('../models/User');

const updateProfile = async(req,res)=>{
    try{
        const {name,role,githubUsername}=req.body;
        if(!name.trim()){
            return res.status(400).json({ error: 'Display name cannot be empty' });
        }

        const updatedUser= await User.findByIdAndUpdate(
            req.user._id,
            {
                name:name.trim(),
                role:role?.trim() || '',
                githubUsername: githubUsername?.trim() || ''
            },
            {returnDocument: 'after'}
        ).select('-password');

        res.status(200).json(updatedUser);
    }catch (error) {
    console.error('Update Profile Error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }

};

module.exports = { updateProfile };