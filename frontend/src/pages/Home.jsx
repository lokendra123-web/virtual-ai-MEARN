import React, { useContext, useEffect } from 'react'
import { userDataContext } from '../context/userContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


function Home() {
  const navigate=useNavigate()
  const { userData,serverUrl,setUserData, getGeminiResponse } = useContext(userDataContext)
  const handleLogOut=async ()=>{
    try {
      const result=await axios.get(`${serverUrl}/api/auth/logout`,{withCredentials:true})
     setUserData(null)
      navigate("/signin")
      
    } catch (error) {
      setUserData(null)
      console.log(error)
      
    }
  }

useEffect(() => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.continuous = true;
  recognition.lang = "en-US";

  recognition.onresult = (e) => {
    console.log(e);
  };

  recognition.start();
}, []);







  return (
    <div className=' w-full h-[100vh] relative flex flex-col justify-center items-center overflow-hidden bg-[radial-gradient(circle_at_top_left,#06b6d455,transparent_25%),radial-gradient(circle_at_bottom_right,#3b82f655,transparent_25%),linear-gradient(to_bottom_right,#0f172a,#111827,#1e3a8a)]'>
      <button
        className='min-w-[180px] h-[52px] absolute top-[20px] right-[30px] mt-10 rounded-full bg-purple-500 border border-cyan-400 text-cyan-300 font-bold text-lg shadow-[0_0_20px_#22d3ee] hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_35px_#22d3ee] transition-all duration-300 cursor-pointer'
      onClick={handleLogOut}
      >
       Log out
      </button>
      <button
        className='min-w-[180px] h-[52px] absolute top-[100px] right-[30px] mt-10 rounded-full bg-purple-500 border border-cyan-400 text-cyan-300 font-bold text-lg shadow-[0_0_20px_#22d3ee] hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_35px_#22d3ee] transition-all duration-300 cursor-pointer'
        onClick={()=>navigate("/customize")}
      >
       Customize
      </button>

      <div className='w-[200px] h-[300px] flex justify-center items-center overflow-hidden rounded-4xl shadow-[0_0_40px_10px_rgba(34,211,238,0.8)]'>
        <img src={userData?.assistantImage} alt="" className='h-full object-cover' />

      </div>
      <h1 className='text-white mt-5 font-bold text-[18px] '>I am {userData?.assistantName} Hello! </h1>
    </div>
  )
}

export default Home
