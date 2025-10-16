import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import ResumeGeneratorPage from './Pages/ResumeGeneratorPage'
import History from './Pages/History'
import Pnf from './Pages/Pnf'
import UserForm from './components/UserForm'

import Foot from './components/Foot'
import Steps from './components/Steps'
import Preview from './components/Preview'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/resume' element={<ResumeGeneratorPage/>}/>
         <Route path='/form' element={<UserForm/>}/>
         <Route path='/steps' element={<Steps/>}/>
          <Route path='/preview' element={<Preview/>}/>
        <Route path='/history' element={<History/>}/>
        <Route path='/*' element={<Pnf/>}/>
        


      </Routes>
      
      <Foot/>
      
      
    </>
  )
}

export default App
