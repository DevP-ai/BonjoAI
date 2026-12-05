import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, googleProvider } from '../utils/firebase'
import api from '../utils/axios.js'

function App() {

  const handleLogin= async (token) => {
    try {
      const {data}= await api.post("/auth/login", {token})
        console.log("Data:", data)
    } catch (error) {
      console.log(`Error: ${error}`)
    }
  }

  const googleLogin = async () => {
    const data = await signInWithPopup(auth,googleProvider)
    const token = await data.user.getIdToken()
    console.log(`Token: ${token}`)
    await handleLogin(token)
  }
  return (
    <div className='w-full h-screen bg-black flex items-center justify-center'>
      <button className='w-50 h-24 bg-amber-300' onClick={googleLogin}>
        Continue with Google
      </button>
    </div>
  )
}

export default App