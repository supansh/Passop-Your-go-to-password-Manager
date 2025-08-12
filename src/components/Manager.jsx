import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';



const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [PasswordArray, setPasswordArray] = useState([])
    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])


    const showPassword = () => {
        if (passwordRef.current.type === "password") {
            passwordRef.current.type = "text"
            ref.current.src = "/icons/eye.svg"
        } else {
            passwordRef.current.type = "password"
            ref.current.src = "/icons/cross-eye.svg"
        }
    }

    const savePassword = () => {
        if(form.site.length>3 && form.username.length>3&&form.password.length>3){
        setPasswordArray([...PasswordArray, { ...form, id: uuidv4() }])
        localStorage.setItem("passwords", JSON.stringify([...PasswordArray, { ...form, id: uuidv4() }]))
        console.log([...PasswordArray, form])
        setform({ site: "", username: "", password: "" });
    }
}

    const deletePassword = (id) => {
        console.log("delete item with id", id)
        let c = confirm("do you really want to delete this record")
        if (c) {

        setPasswordArray(PasswordArray.filter(item => item.id !== id))
        localStorage.setItem("passwords", JSON.stringify(PasswordArray.filter(item => item.id !== id)))
        toast('Password Deleted Successfully', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const editPassword = (id) => {
        console.log("edit item with id", id)
            setform(PasswordArray.filter(item => item.id === id)[0])
            setPasswordArray(PasswordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        navigator.clipboard.writeText(text).then(() => {
            toast('Copied to clipboard!', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        })
    };

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="-z-10 fixed top-0 left-0 w-full h-full">
                <div className="absolute top-0 left-0 w-full min-h-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#047857_100%)] z-[-1]"></div>
            </div>
            <div className="container mx-auto max-w-5xl pt-15 ">
                <div className="logo font-bold text-5xl text-center">
                    <span className='text-green-700'>&lt;</span>
                    <span >Pass</span>
                    <span className='text-green-700'>OP/&gt;</span>
                </div>
                <p className='text-center p-5 text-xl '>Your Own Password Manager</p>
                <div className="text-white flex flex-col p-3 pt-15">
                    <input onChange={handleChange} value={form.site} type="text" name='site' className='border border-green-900 rounded-2xl text-black p-3 py-1' placeholder='Enter Website Url' />
                    <div className="flex pt-2 gap-2">
                        <input onChange={handleChange} value={form.username} type="text" name='username' className='border border-green-900 w-3/4 rounded-2xl text-black p-3 py-1' placeholder='Enter Username' />
                        <div className="relative w-1/4">
                            <input ref={passwordRef} onChange={handleChange} type="password" value={form.password} name='password' className='border border-green-900 w-full rounded-2xl text-black p-3 py-1 ' placeholder='Enter Password' />
                            <span className='absolute top-2 right-2 cursor-pointer'><img ref={ref} className='w-4.5' src="/icons/cross-eye.svg " onClick={showPassword} /></span>
                        </div>
                    </div>
                </div>
                <div className=" flex justify-center w-full ">
                    <button onClick={savePassword} className=' flex items-center border border-black w-fit bg-green-600 rounded-full p-1.5 gap-1 mt-5 font-semibold hover:bg-green-400 hover:font-bold hover:cursor-pointer' >
                        <lord-icon
                            src="https://cdn.lordicon.com/sbnjyzil.json"
                            trigger="hover"
                            stroke="bold"
                            colors="primary:#ffffff,secondary:#ffffff"></lord-icon>
                        Save</button>
                </div>
                <div className="pass-display pt-7">
                    <h2 className='text-xl pb-3'>YOUR PASSWORDS</h2>

                    {PasswordArray.length === 0 && <div className="text-center text-gray-700">No Passwords to show</div>}
                    {PasswordArray.length !== 0 &&
                        <table className="table-auto w-full rounded-md overflow-hidden">
                            <thead className='bg-green-700 text-white'>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>

                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {PasswordArray.map((item, index) => {
                                    return <tr key={index} >

                                        <td className='text-center px-1  py-2 border border-white '>
                                            <div className="flex justify-between items-center">
                                                <span><a href={item.site} target='_blank' className="truncate mr-2">{item.site}</a></span>
                                                <div className='cursor-pointer p-1 '>
                                                    <img className='w-5  h-5' src="/icons/copy-icon.svg" alt="Copy Site" onClick={() => copyText(item.site)} />
                                                </div>
                                            </div>
                                        </td>
                                        <td className='text-center px-1 py-2 border border-white   '>
                                            <div className="flex justify-between items-center">
                                                <span>{item.username}</span>
                                                <div className='cursor-pointer p-1  '>
                                                    <img className='w-5 h-5' src="/icons/copy-icon.svg" alt="Copy Site" onClick={() => copyText(item.username)} />
                                                </div>
                                            </div>
                                        </td>

                                        <td className='text-center px-1 py-2 border border-white  '>
                                            <div className="flex justify-between items-center"><span type='password'>{item.password}</span>

                                                <div className='cursor-pointer p-1 '>
                                                    <img className='w-5 h-5' src="/icons/copy-icon.svg" alt="Copy Site" onClick={() => copyText(item.password)} />
                                                </div>
                                            </div>
                                        </td>
                                        <td className=' text-center px-1 py-2 border border-white '>
                                            <div className='flex justify-center items-center p-0.5 gap-4'>
                                                <span className='cursor-pointer ' onClick={() => { deletePassword(item.id) }}> <svg classxmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="24" height="24" viewBox="0 0 24 24">
                                                    <path d="M 10 2 L 9 3 L 3 3 L 3 5 L 4.109375 5 L 5.8925781 20.255859 L 5.8925781 20.263672 C 6.023602 21.250335 6.8803207 22 7.875 22 L 16.123047 22 C 17.117726 22 17.974445 21.250322 18.105469 20.263672 L 18.107422 20.255859 L 19.890625 5 L 21 5 L 21 3 L 15 3 L 14 2 L 10 2 z M 6.125 5 L 17.875 5 L 16.123047 20 L 7.875 20 L 6.125 5 z"></path>
                                                </svg></span>
                                                <span className='cursor-pointer' onClick={() => { editPassword(item.id) }}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
                                                    strokeLinecap="round" strokeLinejoin="round" className="feather feather-edit">
                                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                    <path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                </svg></span></div>

                                        </td>

                                    </tr>
                                })}
                            </tbody>
                        </table>
                    }
                </div>
            </div >
        </>
    )
}

export default Manager