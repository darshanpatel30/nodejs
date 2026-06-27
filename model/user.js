const  mongoose = require("mongoose");

// Standard email matching regex
const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true,
        trim:true
    },
    email:{
        type:String,
        require:true,
        unique:true,
        trim:true,
        lowercase: true,
        match: [emailRegex, 'Please fill a valid email address'] // Regex check
    },
    password:{
        type:String,
        require:true,
        select:false
    },
    role:{
        type:String,
        trim:true,
        toLower:true,
        enum:['client','agent','supervisor','admin'],
        default:'client'
    },
    isactive:{
        type:Boolean,
        default:true
    }
},{
    timeStamp:true
})

module.exports = mongoose.model('user',userSchema);