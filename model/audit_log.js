const mongoose = require("mongoose");
const auditLogSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        require: true
    },
    action: {
        type: String,
        require: true
    },
    entity_type: {
        type: String,
        require: true,
        trim: true
    },
    entity_id: {
        type: String,
        require: true,
        trim: true
    },
    metadata: {
        type: String,
        trim: true
    },
}, {
    timeStamp: true
})

module.exports = mongoose.model('auditlog', auditLogSchema);