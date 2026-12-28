import React, { useContext } from 'react'
import { userDataContext } from '../context/userContext'

function Card({ image }) {
  const {serverUrl,userData,setUserData,backendImage,setBackendImage,frontendImage,setFrntendImage,selectedImage,setSelectedImage}=useContext(userDataContext)
  return (
    <div className={`w-[80px] h-[160px] lg:w-[150px] lg:h-[180px] bg-[blue] border-2 border-gray-500 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-400 hover:border-4 hover:border-cyan-400 cursor-pointer ${selectedImage==image?"border-4 border-white shadow-2xl shadow-black ":null}`} 
    onClick={()=>{setSelectedImage(image)
      setBackendImage(null)
      setFrntendImage(null)
    }}>
      <img src={image} className='h-full w-full object-cover' alt="" />
    </div>
  )
}

export default Card