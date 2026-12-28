import React, { useContext, useState } from 'react'
import { userDataContext } from '../context/userContext'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { MdKeyboardBackspace } from "react-icons/md"

function Customize2() {
    const {
        userData,
        backendImage,
        selectedImage,
        serverUrl,
        setUserData
    } = useContext(userDataContext)

    const [assistantName, setAssistantName] = useState(
        userData?.assistantName || ""
    )
    const [loading,setLoading]=useState(false)
    const navigate=useNavigate()

    const handleUpdateAssistant = async () => {
        setLoading(true)
        try {
            let formData = new FormData()

            formData.append("assistantName", assistantName)

            if (backendImage) {
                formData.append("assistantImage", backendImage)
            } else {
                formData.append("imageUrl", selectedImage)
            }

            const result = await axios.post(
                `${serverUrl}/api/user/update`,
                formData,
                { withCredentials: true }
            )
            setLoading(false)
            console.log(result.data)
            setUserData(result.data)
            navigate("/")

        } catch (error) {
            setLoading(false)
            console.log(error)
        }
    }

    return (
        <div className=' relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-[radial-gradient(circle_at_top_left,#06b6d455,transparent_25%),radial-gradient(circle_at_bottom_right,#3b82f655,transparent_25%),linear-gradient(to_bottom_right,#0f172a,#111827,#1e3a8a)]'>
             <MdKeyboardBackspace
                className="absolute top-[30px] left-[30px] text-white text-3xl cursor-pointer" onClick={()=>navigate("/customize")}
            />

            <h1 className='text-white text-2xl mb-5 font-bold'>
                Enter you <span className='text-yellow-300'>Assistant Name</span>
            </h1>

            <input
                type='text'
                placeholder='Enter Name'
                className='w-full mt-5 max-w-[600px] h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]'
                required
                onChange={(e) => setAssistantName(e.target.value)}
                value={assistantName}
            />

            {assistantName && (
                <button
                    className='min-w-[180px] h-[52px] mt-10 rounded-full bg-purple-500 border border-cyan-400 text-cyan-300 font-bold text-lg shadow-[0_0_20px_#22d3ee] hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_35px_#22d3ee] transition-all duration-300 cursor-pointer'
                    onClick={() => {
                        handleUpdateAssistant()
                    }}
                >
                    Create
                </button>
            )}

        </div>
    )
}

export default Customize2