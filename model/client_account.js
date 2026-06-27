const mongoose = require("mongoose");

const clientAccountSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    companyname: {
        type: String,
        require: true,
    },
    billingrefrence: {
        type: String,
        require: true
    },
    isactive: {
        type: Boolean,

    }
}, {
    timeStamp: true
})

module.exports = mongoose.model('clientaccount', clientAccountSchema);