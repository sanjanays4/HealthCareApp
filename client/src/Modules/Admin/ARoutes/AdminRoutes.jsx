import React from 'react'
import {  Routes, Route } from 'react-router-dom'
import ALogin from '../AComponents/ALogin'
import AHome from '../AComponents/AHome'
import Sidebar from '../AComponents/Sidebar'
import ViewPatient from '../AComponents/ViewPatient'
import ViewAppointments from '../AComponents/ViewAppointments'
import AddDoctors from '../AComponents/AddDoctors'
import ViewDoctor from '../AComponents/ViewDoctor'
import UpdateDoctorDetails from '../AComponents/UpdateDoctorDetails'
import ViewDepartment from '../AComponents/ViewDepartment'
import AddDepartment from '../AComponents/AddDepartment'
import UpdateDepartment from '../AComponents/UpdateDepartment'
import ViewFeedback from '../AComponents/ViewFeedback'
import ViewPayments from '../AComponents/ViewPayments'

export default function AdminRoutes() {
  return (
   
      <Routes>
        <Route path="/" element={<ALogin />} />
        <Route element={<Sidebar/>}>
        <Route path="/Home" element={<AHome/>} />
        <Route path="/ViewPatient" element={<ViewPatient/>} />
        <Route path="/AddDoctors" element={<AddDoctors/>} />
        <Route path="/ViewDoctor" element={<ViewDoctor/>} />
        <Route path="/UpdateDoctorDetails/:id" element={<UpdateDoctorDetails/>} />
        <Route path="/ViewAppointments" element={<ViewAppointments/>} />
        <Route path="/ViewDepartment" element={<ViewDepartment/>} />
        <Route path="/AddDepartment" element={<AddDepartment/>} />
        <Route path="/ViewFeedback" element={<ViewFeedback/>} />
        <Route path="/ViewPayments" element={<ViewPayments/>} />
        <Route path="/UpdateDepartment/:id" element={<UpdateDepartment/>} />
        </Route>
      </Routes>
 
  )
}
