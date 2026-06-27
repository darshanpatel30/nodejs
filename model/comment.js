const mongoose = require("mongoose");
const user = require("./user");
const ticket = require("./ticket");

const commentSchema = new mongoose.Schema({
    ticketid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ticket'
    },
    autheruserid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    body: {
        type: String,
        require: true
    },
    internalcomment:{
        type: String,

    }
}, {
    timeStamp: true
})

module.exports = mongoose.model('comment', commentSchema);