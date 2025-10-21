import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
export default function AppRoutes(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/customer/home' replace />} />
        <Route path='/admin/dashboard' element={<div>Admin Dashboard</div>} />
        <Route path='/vendor/dashboard' element={<div>Vendor Dashboard</div>} />
        <Route path='/customer/home' element={<div>Customer Home</div>} />
      </Routes>
    </BrowserRouter>
  )
}
