const appointmenttable = require("../Model/appointment_model")
const Feedback = require("../Model/feedback_model");

// const createappointment = async (req, res) => {
//     try {
//         const { name, email, phone, address, date, slot } = req.body;
//         const doctorId = req.params.doctorId
//         const pid = req.userid
//         const patientemail = await appointmenttable.findOne({ email })
//         if (patientemail) {
//             return res.json({ message: "email already exists" })
//         }
//         const alreadyBooked =
//             await appointmenttable.findOne({
//                 doctorId,
//                 date,
//                 slot
//             });

//         if (alreadyBooked) {
//             return res.status(400).json({ message: "Slot already booked" });
//         }
//         const appointmentdetails = new appointmenttable({
//             name,
//             email,
//             phone,
//             address,
//             patientId: pid,
//             doctorId,
//             date,
//             slot
//         })
//         await appointmentdetails.save();
//         res.status(201).json({ message: "Appointment made successfully", udata: appointmentdetails })
//     } catch (error) {
//         console.log(error)
//         res.status(500).json({ message: "Server error", error })
//     }
// }

const createappointment = async (req, res) => {
    try {
        const { name, email, phone, address, date, slot } = req.body;
        const doctorId = req.params.doctorId;
        const pid = req.userid;

        // ✅ check slot already booked
        const alreadyBooked = await appointmenttable.findOne({
            doctorId,
            date,
            slot
        });

        if (alreadyBooked) {
            return res.status(400).json({
                message: "Slot already booked"
            });
        }

        const appointmentdetails = new appointmenttable({
            name,
            email,
            phone,
            address,
            patientId: pid,
            doctorId,
            date,
            slot
        });

        await appointmentdetails.save();

        return res.status(201).json({
            message: "Appointment made successfully",
            udata: appointmentdetails
        });

    } catch (error) {
        console.log(error);

        // ✅ handle Mongo duplicate error (extra safety)
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        return res.status(500).json({
            message: "Server error"
        });
    }
};

const getappointment = async (req, res) => {
    try {
        const getallappointments = await appointmenttable.find()
            .populate("doctorId", "name specialization")
            .populate("patientId", "name phone email address")
        console.log(getallappointments)
        res.status(200).json({ message: "appointment fetched", allappointments: getallappointments })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const getappointmentbyid = async (req, res) => {
    try {
        const did = req.params.id
        const appointmentbyid = await appointmenttable.findById(did)
        console.log(appointmentbyid)
        res.status(200).json({ message: "appointment fetched", appointmentbyid })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const getpatientappointments = async (req, res) => {
    try {
        const pid = req.userid
        const Feedback = require("../Model/feedback_model");

        const appointments = await appointmenttable.find({
            patientId: pid
        })
            .populate("doctorId", "name specialization")
            .populate("patientId", "name phone email address")
            .lean();

        const updatedAppointments = await Promise.all(
            appointments.map(async (a) => {
                const fb = await Feedback.findOne({ appointmentId: a._id });
                return {
                    ...a,
                    feedbackGiven: !!fb
                };
            })
        );

        res.status(200).json({
            message: "patient appointments fetched",
            allappointments: updatedAppointments
        });

        res.status(201).json({
            message: "patient appointments fetched",
            allappointments: appointments
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}


const deleteappointment = async (req, res) => {
    try {
        const { id } = req.params
        const deleteappointment = await appointmenttable.findByIdAndDelete(id)
        console.log(deleteappointment)
        res.status(200).json({ message: "appointment deleted", d_appointment: deleteappointment })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const updateappointment = async (req, res) => {
    try {
        const { status } = req.body
        const updated = await appointmenttable.findByIdAndUpdate(req.params.id, { status }, { new: true })
        if (!updated) {
            return res.status(404).json({ message: "appointment not found" })
        }
        res.status(200).json({ message: "appointment status updated", updateddata: updated })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}


module.exports = { createappointment, getappointment, getappointmentbyid, getpatientappointments, deleteappointment, updateappointment }