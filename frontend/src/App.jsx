import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, googleProvider } from '../utils/firebase'
import api from '../utils/axios.js'
import Home from './pages/Home.jsx'

function App() {

  return (
    <>
    <Home/>
    </>
  )
}

export default App