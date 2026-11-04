const mongoose = require("mongoose")

const courierSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    vehicle: {
        type: String,
        required: true
    }
}) 

module.exports = mongoose.model(
    "Courier",
    courierSchema
)