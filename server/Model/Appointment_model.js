const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema({
    name:{type:String},
    email:{type:String},
    phone:{type:Number},
    address:{type:String},
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
    },
    date: { type: String,required: true},
    slot: { type: String, required: true},
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected', 'Completed'],
        default: 'Pending'
    },
    isPaid: {
  type: Boolean,
  default: false
}

})

// module.exports = mongoose.model('Appointment', appointmentSchema)
module.exports =
  mongoose.models.Appointment ||
  mongoose.model("Appointment", appointmentSchema);