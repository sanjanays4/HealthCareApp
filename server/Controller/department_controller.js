const departmenttable = require("../Model/Department_model")

const registerdepartment = async (req, res) => {
    try {
        const { name, description } = req.body;
        const departmentdetails = new departmenttable({
            name,
            description
        })
        await departmentdetails.save();
        res.status(201).json({ message: "Department added successfully", udata: departmentdetails })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}
const getdepartment = async (req, res) => {
    try {
        const getalldepartments = await departmenttable.find()
        console.log(getalldepartments)
        res.status(200).json({ message: "department fetched", alldepartments: getalldepartments })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const getdepartmentbyid = async (req, res) => {
    try {
        const uid = req.params.id
        const departmentbyid = await departmenttable.findById(uid)
        console.log(departmentbyid)
        res.status(200).json({ message: "department fetched", departmentbyid })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }

}

const deletedepartment = async (req, res) => {
    try {
        const d_id = req.params.id
        const deletedepartment = await departmenttable.findByIdAndDelete(d_id)
        console.log(deletedepartment)
        res.status(200).json({ message: "department deleted", d_department: deletedepartment })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}

const updatedepartment = async (req, res) => {
    try {
        // const uid = req.params.id *one method*
        const { id } = req.params
        const body = req.body
        const updateddepartment = await departmenttable.findByIdAndUpdate(id, body, { new: true })//to keep new value
        console.log(updateddepartment)
        res.status(200).json({ message: "department details updated", updatedata: updateddepartment })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error", error })
    }
}


module.exports = { registerdepartment, getdepartment, getdepartmentbyid, deletedepartment, updatedepartment }