const mongoose=require('mongoose');

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLength:3,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    credits:{
        type:Number,
        default:5
    },
    role:{
        type:String,
        default:""
    },
    githubUsername:{
        type:String,
        default:""
    }

},{timestamps:true});

module.exports=mongoose.model('User',userSchema);
