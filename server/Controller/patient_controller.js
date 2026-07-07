const patienttable = require("../Model/Patient_model")
const jwt = require("jsonwebtoken")
const SECRET_KEY = "product-crud"

const registerpatient = async (req, res) => {
    try {
        const { name, email, password, phone, address, age, gender, bloodGroup, profileImage } = req.body;
        const patientemail = await patienttable.findOne({ email })
        if (patientemail) {
            res.json({ message: "email already exists" })
        }
        const patientdetails = new patienttable({
            name,
            email,
            password,
            phone,
            address,
            age,
            gender,
            bloodGroup,
            profileImage
        })
        await patientdetails.save();
        res.status(201).json({ message: "Patient added successfully", udata: patientdetails })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}
const getpatient = async (req, res) => {
    try {
        const getallpatients = await patienttable.find()
        console.log(getallpatients)
        res.status(200).json({ message: "patient fetched", allpatients: getallpatients })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const getpatientbyid = async (req, res) => {
    try {
        const uid = req.params.id
        const patientbyid = await patienttable.findById(uid)
        console.log(patientbyid)
        res.status(200).json({ message: "patient fetched", patientbyid })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }

}

const deletepatient = async (req, res) => {
    try {
        const d_id = req.params.id
        const deletepatient = await patienttable.findByIdAndDelete(d_id)
        console.log(deletepatient)
        res.status(200).json({ message: "patient deleted", d_patient: deletepatient })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const updatepatient = async (req, res) => {
    try {
        // const uid = req.params.id *one method*
        const { id } = req.params
        const body = req.body
        const updatedpatient = await patienttable.findByIdAndUpdate(id, body, { new: true })//to keep new value
        console.log(updatedpatient)
        res.status(200).json({ message: "patient details updated", updatedata: updatedpatient })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const patientlogin = await patienttable.findOne({
            email, password
        })
        if (!patientlogin) {
            res.json({ success: false, message: "invalid details" })
        } else {
            const token = await jwt.sign({ id: patientlogin.id }, SECRET_KEY)
            res.json({ success: true, message: "login successfull!!", token })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error", error });
    }
}

const getprofile = async (req, res) => {
    try {
        const patient = await patienttable.findById(req.userid)
        res.json({ success: true, udata: patient })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error" })
    }
}

const updateprofile = async (req, res) => {
    try {
        const id = req.userid
        const { name, email, password, phone, address, age, gender, bloodGroup } = req.body;
        const existingPatient = await patienttable.findById(id);
        if (!existingPatient) {
            return res.status(404).json({ message: "User not found" });
        }
        const profileImage = req.file ? req.file.filename : existingPatient.profileImage;
        const updatedpatient = await patienttable.findByIdAndUpdate(req.userid, {name, email, password, phone, address, age, gender, bloodGroup, profileImage }, { new: true })
        res.json({ message: "profile updated", success: true, udetails: updatedpatient })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

module.exports = { registerpatient, getpatient, getpatientbyid, deletepatient, updatepatient, Login, getprofile, updateprofile }