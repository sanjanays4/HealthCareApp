import React from 'react'
import {  Routes,Route } from 'react-router-dom'
import UHome from '../UComponents/UHome'
import ULogin from '../UComponents/ULogin'
import URegister from '../UComponents/URegister'
import Topbar from '../UComponents/Topbar'
import ViewDoctors from '../UComponents/ViewDoctors'
import ViewDoctorDetails from '../UComponents/ViewDoctorDetails'
import BookAppointments from '../UComponents/BookAppointments'
import TrackStatus from '../UComponents/TrackStatus'
import MyProfile from '../UComponents/MyProfile'
import Feedback from '../UComponents/Feedback'
import FAQ from '../UComponents/FAQ'


export default function UserRoutes() {
  return (
    <Routes>
        <Route element={<Topbar/>}>
        <Route path='/Home' element={<UHome/>}/>
        <Route path='/ViewDoctors' element={<ViewDoctors/>}/>
        <Route path='/ViewDoctorDetails/:id' element={<ViewDoctorDetails/>}/>
        <Route path='/BookAppointments/:doctorId' element={<BookAppointments/>}/>
        <Route path='/TrackStatus' element={<TrackStatus/>}/>
        <Route path='/Feedback/:appointmentId' element={<Feedback/>}/>
        <Route path='/FAQ' element={<FAQ/>}/>
        </Route>
        <Route path='/' element={<ULogin/>}/>
        <Route path='/URegister' element={<URegister/>}/>
        <Route path='/MyProfile' element={<MyProfile/>}/>
    </Routes>
  )
}
