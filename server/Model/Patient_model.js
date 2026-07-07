const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema({
    name: { type: String },
    email: { type: String, unique: true },
    password: { type: String },
    phone: { type: Number ,require:true},
    address: { type: String },
    age: { type: Number },
    gender: { type: String },
    bloodGroup: { type: String },
    profileImage: { type: String },
})

module.exports = mongoose.model('Patient', patientSchema)