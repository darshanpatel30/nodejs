const mongoose = require("mongoose");
const ticketSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        require: true
    },
    categoryid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'category'
    },
    title: {
        type: String,
        trim:true,
        require: true
    },
    description: {
        type: String,
        require: true
    },
    priority: {
        type: String,
        enum: ['low', 'normal', 'high', 'urgent']
    },
    status: {
        type: String,
        enum: ['open', 'in_progress', 'resolved', 'closed', 'reopened'],
        default: 'open'
    },
    agentid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        default: null
    },
    isactive: {
        type: Boolean,
    }
}, {
    timeStamp: true
})

module.exports = mongoose.model('ticket', ticketSchema);