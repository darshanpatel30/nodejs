const mongoose = require("mongoose");
const notificationSchema = new mongoose.Schema({
    notifieduserid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        require: true
    },
    channel: {
        type: String,
        enum: ['email', 'internal'],
        trim: true
    },
     event_type: {
        type: String,
        trim: true,
        require: true
    },
    payload: {
        type: String,
        require: true
    },
    isread: {
        type: Boolean,
        trim: true
    }
}, {
    timeStamp: true
})

module.exports = mongoose.model('notification', notificationSchema);