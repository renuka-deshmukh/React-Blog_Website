import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from './components/Navbar'
import Dashboard from './assets/pages/Dashboard'
import AddBlog from './assets/pages/AddBlog'
import BlogDetails from './assets/pages/BlogDetails'
import UpdateBlog from './assets/pages/UpdateBlog'

function App() {

  return (
    <>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Dashboard />}></Route>
        <Route path='/:ID' element={<BlogDetails />}></Route>
        <Route path='/create' element={<AddBlog />}></Route>
        <Route path='/update/:ID' element={<UpdateBlog />}></Route>
      </Routes>
      </BrowserRouter>   
    </>
  )
}

export default App
