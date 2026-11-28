import { Route, Routes } from 'react-router'
import './App.css'

function App() {

  return (
    <div className='text-green-500'>
    <Routes>
      <Route path='/' element={<>home</>}/>
    </Routes>
    </div>
  )
}

export default App
