const express = require('express')
const {createappointment, getappointment, getappointmentbyid,updateappointment, deleteappointment, getpatientappointments}= require('../Controller/appointment_controller')
const Auth = require("../Middleware/Auth")
const route = express.Router()


route.post('/createappointment/:doctorId',Auth,createappointment)
route.get('/getappointment',getappointment)
route.get('/getappointmentbyid/:id',getappointmentbyid)
route.get('/getpatientappointments',Auth,getpatientappointments)
route.put('/updateappointment/:id',updateappointment)
route.delete('/deleteappointment/:id',deleteappointment)

module.exports= route