import { use, useEffect } from 'react'
import Login from './pages/Login'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import {supabase} from './supabase/client.js'
import { Routes,Route ,useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

function App() {
  const navigate=useNavigate()

useEffect(() => {
  supabase.auth.onAuthStateChange((event, session) => {
    if(!session){
      navigate('/login')
    } else {
      navigate('/')
    }
  })
})
return (
   <>
    <Routes>
      <Route path='/' element={<Home></Home>}></Route>
      <Route path='/Login' element={<Login></Login>}></Route>
      <Route path='*' element={<NotFound></NotFound>}></Route>
    </Routes>
    <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
   </>
  )
}

export default App
