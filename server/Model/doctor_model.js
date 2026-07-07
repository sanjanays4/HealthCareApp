const mongoose = require('mongoose')

const doctorschema = new mongoose.Schema({
    name: { type: String },
    email: { type: String, unique: true },
    phone: { type: Number },
    qualification: { type: String },
    specialization: { type: String },
    experience: { type: Number },
    availability: { type: [String] },
    timings: {
        from: String,
        to: String
    },
    consultationFee: { type: Number },
    hospitalName: { type: String },
    patientsTreated: { type: Number },
    rating: { type: Number },
    about: { type: String },
    departmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department"
    },
    doctorimage: { type: String }
})

module.exports = mongoose.model('Doctor', doctorschema)