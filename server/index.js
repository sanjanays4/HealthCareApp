const express = require('express')
const dbconnection = require('./db')
const cors = require("cors")
const app = express()

const PORTNUMBER = 7000
app.listen(PORTNUMBER,()=>{
    console.log(`Server is running on portnumber: ${PORTNUMBER}`)
})

app.use(cors())
app.use(express.json())
dbconnection()

app.get("/", (req, res) => {
  res.send("API working");
});


app.use('/admin',require('./Routes/admin_route'))
app.use('/patient',require('./Routes/patient_routes'))
app.use('/doctor',require('./Routes/doctor_route'))
app.use('/department',require('./Routes/department_route'))
app.use("/image",express.static("./Uploads"))
app.use('/appointment',require('./Routes/appointment_route'))
app.use('/payment',require('./Routes/paymentRoutes'))
app.use('/feedback',require('./Routes/feedback_route'))

