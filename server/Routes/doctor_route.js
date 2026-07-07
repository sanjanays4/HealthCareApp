    const express = require('express')
    const {registerdoctor, getdoctor, getdoctorbyid,updatedoctor, deletedoctor}= require('../Controller/doctor_controller')

    const route = express.Router()

    const upload = require('../Middleware/imageupload')

    route.post('/registerdoctor',upload.single('doctorimage'),registerdoctor)
    route.get('/getdoctor',getdoctor)
    route.get('/getdoctorbyid/:id',getdoctorbyid)
    route.put('/updatedoctor/:id',upload.single('doctorimage'),updatedoctor)
    route.delete('/deletedoctor/:id',deletedoctor)

    module.exports= route