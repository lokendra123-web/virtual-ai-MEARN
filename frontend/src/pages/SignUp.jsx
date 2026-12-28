import React, { useContext, useState } from 'react'
import bg from "../assets/robot5.png"
import { IoEye, IoEyeOff } from "react-icons/io5"
import { useNavigate } from 'react-router-dom'
import { userDataContext } from '../context/userContext'
import Customize from "./Customize";
import axios from "axios"


function SignUp() {
  const [showPassword, setShowPassword] = useState(false)
  const { serverUrl,userData,setUserData } = useContext(userDataContext)
  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [loading,setLoading]=useState(false)
  const [password, setPassword] = useState("")
  const [err, setErr] = useState("")
  const handleSignUp = async (e) => {
    e.preventDefault()
    setErr("")
    setLoading(true)
    try {
      let result = await axios.post(`${serverUrl}/api/auth/signup`, {
        name, email, password
      }, { withCredentials: true })
      setUserData(result.data)
      setLoading(false)
      navigate("/Customize")

    } catch (error) {
      console.log(error)
      setUserData(null)
      setLoading(false)
      setErr(error.response.data.message)

    }

  }


  return (
    <div className='w-full h-[100vh] bg-cover flex justify-center items-center ' style={{ backgroundImage: `url(${bg})` }}>
      <form className='w-[90%] h-[500px] max-w-[500px] bg-[#00000000] backdrop-blur shadow-lg shadow-blue-900 flex flex-col items-center justify-center gap-[20px] px-[20px]' onSubmit={handleSignUp}>
        <h1 className='text-white text-[28px] font-semibold mb-[30px]'>Register To Start <span className='text-amber-200'>Communication </span></h1>
        <input type='text' placeholder='Enter your name ' className='w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300  px-[20px] py-[10px] rounded-full text-[18px] ' required onChange={(e) => setName(e.target.value)} value={name} />

        <input type='Email' placeholder='email' className='w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300  px-[20px] py-[10px] rounded-full text-[18px] ' required onChange={(e) => setEmail(e.target.value)} value={email} />
        <div className='w-full relative h-[60px] border-2 border-white bg-transparent text-white rounded-full text-[18px] '>


          <input type={showPassword ? "text" : "password"} placeholder='Password' className='w-full h-full rounded-full outline-none bg-transparent  placeholder-gray-300  px-[20px] py-[10px]' required onChange={(e) => setPassword(e.target.value)} value={password} />
          {!showPassword && <IoEye className='absolute top-[15px] cursor-pointer right-[20px] w-[25px] h-[25px] text-white' onClick={() => setShowPassword(true)} />}
          {showPassword && <IoEyeOff className='absolute cursor-pointer top-[15px] right-[20px] w-[25px] h-[25px] text-white' onClick={() => setShowPassword(false)} />}
        </div>

        {err.length > 0 && (
          <p className="text-yellow-500 text-[17px] font-bold">
            *{err}
          </p>
        )}
        <button className='min-w-[150px] mt-2 h-[40px] bg-blue-500 text-white font-bold hover:bg-yellow-300 hover:text-black cursor-pointer shadow-2xl shadow-amber-300 rounded-full'disabled={loading}>{loading?"Loading...":"Sign Up"}</button>
        <p className='text-white cursor-pointer' onClick={() => navigate("/signin")}>Already have an accoun ? <span className='text-yellow-200'>Sign In</span></p>
      </form>
    </div>
  )
}

export default SignUp
