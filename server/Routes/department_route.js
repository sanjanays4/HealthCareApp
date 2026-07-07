const express = require('express')
const { registerdepartment, getdepartment, getdepartmentbyid, deletedepartment, updatedepartment } = require('../Controller/department_controller')

const route = express.Router()

route.post('/registerdepartment', registerdepartment)
route.get('/getdepartment', getdepartment)
route.get('/getdepartmentbyid/:id', getdepartmentbyid)
route.delete('/deletedepartment/:id', deletedepartment)
route.put('/updatedepartment/:id', updatedepartment)

module.exports = route