const express = require('express')

const { registerpatient, getpatient, getpatientbyid, deletepatient, Login, getprofile, updateprofile,updatepatient } = require('../Controller/patient_controller')

const route = express.Router()
const auth = require("../Middleware/Auth")


route.post('/registerpatient', registerpatient)
route.post('/Login', Login)
route.get('/getpatient', getpatient)
route.get('/getpatientbyid/:id', getpatientbyid)
route.delete('/deletepatient/:id', deletepatient)
route.put('/updatepatient/:id',updatepatient)
route.get('/getprofile', auth, getprofile)
route.put('/updateprofile', auth, updateprofile)

module.exports = route