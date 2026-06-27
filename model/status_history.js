const mongoose = require("mongoose");
const statusHistorySchema = new mongoose.Schema({
    ticketid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ticket',
        require: true
    },
    from_status: {
        type: String,
        require: true,
        trim: true
    },
    to_status: {
        type: String,
        require: true,
        trim: true
    },
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        require: true
    }
}, {
    timeStamp: true
})

module.exports = mongoose.model('statushistory', statusHistorySchema);