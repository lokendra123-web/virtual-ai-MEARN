import React, { useContext, useRef, useState } from 'react'
import Card from '../components/Card'
import image1 from "../assets/ai1.jpg"
import image2 from "../assets/ai3.webp"
import image3 from "../assets/ai4.avif"
import image4 from "../assets/ai6.webp"
import { RiImageAddLine } from "react-icons/ri"
import { userDataContext } from '../context/userContext'
import { useNavigate } from 'react-router-dom'
import { MdKeyboardBackspace } from "react-icons/md"
function Customize() {
  const { serverUrl, userData, setUserData, backendImage, setBackendImage, frontendImage, setFrntendImage, selectedImage, setSelectedImage } = useContext(userDataContext)
  const inputImage = useRef()
  const navigate = useNavigate()

  const handleImage = (e) => {
    const file = e.target.files[0]
    setBackendImage(file)
    setFrntendImage(URL.createObjectURL(file))

  }
  return (
    <div className='w-full h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
      <MdKeyboardBackspace
        className="absolute top-[30px] left-[30px] text-white text-3xl cursor-pointer" onClick={() => navigate("/")}
      />

      <h1 className='text-white text-2xl font-bold text-center flex-col  mt-10'>Select Your <span className='text-yellow-300'>Assistant Image</span> </h1>
      <div className='w-[90%] max-w-[60%]  flex justify-center mt-10 mb-10 gap-[20px] items-center flex-wrap'>
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image1} />

        <div className={`w-[80px] h-[160px] lg:w-[150px] lg:h-[180px] flex items-center justify-center bg-[blue] border-2 border-gray-500 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-black hover:border-4 hover:border-white cursor-pointer ${selectedImage == "input" ? "border-4 border-white shadow-2xl shadow-black " : null}`} onClick={() => { inputImage.current.click(); setSelectedImage("input") }}>

          {!frontendImage && <RiImageAddLine className="text-white w-[25px] h-[25px]" />}
          {frontendImage && <img src={frontendImage} className='h-full object-cover' />}

        </div>

      </div>
      <input type="file" accept='image/*' ref={inputImage} hidden onChange={handleImage} />

      {selectedImage && <button className='min-w-[180px] h-[52px] mt-4 rounded-full bg-purple-500 border border-cyan-400 text-cyan-300 font-bold text-lg shadow-[0_0_20px_#22d3ee] hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_35px_#22d3ee] transition-all duration-300 cursor-pointer' onClick={() => navigate("/customize2")} >Next</button>
      }



    </div>
  )
}

export default Customize