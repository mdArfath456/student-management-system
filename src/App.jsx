import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import RegisterYourself from './components/RegisterYourself'
import StudentLogin from './components/StudentLogin'
import CourseRegistration from './components/CourseRegistration'
import StudentDashboard from './components/StudentDashboard'
import AdminLogin from './components/AdminLogin'
import AdminRegister from './components/AdminRegister'
import AdminDashboard from './components/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/register-student' element={<RegisterYourself />} />
          <Route path='/student-login' element={<StudentLogin />} />
          <Route path='/register-course' element={
            <ProtectedRoute>
              <CourseRegistration />
            </ProtectedRoute>
          } />
          <Route path='/student-dashboard' element={
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          } />
          <Route path='/admin-register' element={<AdminRegister />} />
          <Route path='/admin-login' element={<AdminLogin />} />
          <Route path='/admin-dashboard' element={<AdminDashboard />} />
        </Routes >
      </BrowserRouter>
    </>

  )
}

export default App
