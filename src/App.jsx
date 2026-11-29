import { Route, Routes } from 'react-router'
import './App.css'
import ListingPage from './pages/ListingPage'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import { useState } from 'react'
import CreateTracking from './pages/CreateTracking'

function App() {

  const [AllTrackings,setAllTracking] = useState([{
    title:"t1",
    description:"d1"
  },
  {
    title:"t1",
    description:"d2"
  }
])

  return (
    <div className='flex flex-col h-[100vh] w-[100%]'>
    <div className='w-[100%] h-[5%]'>
    <NavBar/>
    </div>
    <div className='flex h-[95%] w-[100%]'>
    <div className='h-[100%] w-[22%]'>
      <SideBar/>
    </div>
    <div className='h-[100%] w-[78%]'>
    <Routes>
      <Route path='/' element={<ListingPage/>}/>
      <Route path='/create' element={<CreateTracking/>}/>
    </Routes>
    </div>
    </div>
    </div>
  )
}

export default App
