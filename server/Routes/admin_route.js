const express = require('express')
const {adminregister,adminlogin} = require('../Controller/admin_controller')

const route = express.Router()

route.post('/adminregister', adminregister)
route.post('/adminlogin', adminlogin)

module.exports = route