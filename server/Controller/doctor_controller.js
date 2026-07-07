const doctortable = require("../Model/doctor_model")

const registerdoctor = async (req, res) => {
    try {
        const { name, email, phone, qualification, specialization, experience, consultationFee, hospitalName, patientsTreated, rating, about, departmentId } = req.body;
        const availability = req.body.availability
            ? JSON.parse(req.body.availability)
            : [];

        const timings = req.body.timings
            ? JSON.parse(req.body.timings)
            : { from: "", to: "" };
        const doctoremail = await doctortable.findOne({ email })
        if (doctoremail) {
            return res.status(400).json({ message: "email already exists" });
        }
        const dimage = req.file ? req.file.filename : null
        const doctordetails = new doctortable({
            name,
            email,
            phone,
            qualification,
            specialization,
            experience,
            availability,
            timings,
            consultationFee,
            hospitalName,
            patientsTreated,
            rating,
            about,
            departmentId,
            doctorimage: dimage
        })
        await doctordetails.save();
        res.status(201).json({ message: "Doctor added successfully", udata: doctordetails })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}
const getdoctor = async (req, res) => {
    try {
        const getalldoctors = await doctortable.find()
            .populate("departmentId", "name");
        console.log(getalldoctors)
        res.status(200).json({ message: "doctor fetched", alldoctors: getalldoctors })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const getdoctorbyid = async (req, res) => {
    try {
        const did = req.params.id
        const doctorbyid = await doctortable.findById(did)
        console.log(doctorbyid)
        res.status(200).json({ message: "doctor fetched", docdata: doctorbyid })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }

}

const deletedoctor = async (req, res) => {
    try {
        const { id } = req.params
        const deletedoctor = await doctortable.findByIdAndDelete(id)
        console.log(deletedoctor)
        res.status(200).json({ message: "doctor deleted", d_doctor: deletedoctor })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const updatedoctor = async (req, res) => {
    try {
        const { id } = req.params
        const { name, email, phone, qualification, specialization, experience, consultationFee, hospitalName, patientsTreated, rating, about, departmentId } = req.body
        const availability = JSON.parse(req.body.availability)
        const timings = JSON.parse(req.body.timings)
        const existingDoctor = await doctortable.findById(id);
        if (!existingDoctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }
        const dimage = req.file ? req.file.filename : existingDoctor.doctorimage;
        const updateddoctor = await doctortable.findByIdAndUpdate(id, { name, email, phone, qualification, specialization, experience, availability, timings, consultationFee, hospitalName, patientsTreated, rating, about, departmentId, doctorimage: dimage }, { new: true })//to keep new value
        console.log(updateddoctor)
        res.status(200).json({ message: "doctor details updated", updatedata: updateddoctor })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}


module.exports = { registerdoctor, getdoctor, getdoctorbyid, deletedoctor, updatedoctor }