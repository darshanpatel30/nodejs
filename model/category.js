const  mongoose = require("mongoose");
const categorySchema = new mongoose.Schema({
    name:{
        type:String,
        require:true,
        trim:true
    },
    type:{
        type:String,
        enum:['ticket','article'],
        trim:true
    },
    isactive:{
        type:Boolean,
    
    }
},{
    timeStamp:true
})

module.exports = mongoose.model('category',categorySchema);