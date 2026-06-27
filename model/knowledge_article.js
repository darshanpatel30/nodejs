const mongoose = require("mongoose");
const knowledgeArticleSchema = new mongoose.Schema({
    categoryid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'category'
        },
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        require: true
    },
     title: {
        type: String,
        trim:true,
        require: true
    },
    body: {
        type: String,
        require: true
    },
    status:{
        type:String,
        enum:['draft','published','archived'],
        trim:true
    }
}, {
    timeStamp: true
})

module.exports = mongoose.model('knowledgearticle', knowledgeArticleSchema);