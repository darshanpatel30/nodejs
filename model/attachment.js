const mongoose = require("mongoose");
const attachmentSchema = new mongoose.Schema({
    ticketid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ticket',
        require: true
    },
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        require: true
    },
    originalfilename: {
        type: String,
        trim:true,
        require: true
    },
    generatedstoragekey: {
        type: String
    },
    mimetype: {
        type: String
    },
    sizeinbytes: {
        type: String
    }
}, {
    timeStamp: true
})

module.exports = mongoose.model('attachment', attachmentSchema);