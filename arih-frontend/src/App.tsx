import React from 'react'
import './index.css'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'

const App: React.FC = () => {
  return(
      <div className='w-full bg-arih-black'>
        <Navbar />
        <LandingPage />
      </div>
  )
}

export default App;