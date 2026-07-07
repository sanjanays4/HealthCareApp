import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UserRoutes from './Modules/User/URoutes/UserRoutes'
import AdminRoutes from './Modules/Admin/ARoutes/AdminRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<UserRoutes/>} />
        <Route path="/Admin/*" element={<AdminRoutes/>} />
      </Routes>
    </BrowserRouter> 
  )
}
