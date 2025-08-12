import React from 'react'


const Navbar = () => {

  const redirect = () => {
    window.open('http://localhost:5173/')
  }

  return (
    <nav className='bg-white  p-2.5 '>
      <div className='mx-auto max-w-5xl flex justify-between items-center'>

        <div className="logo text-black font-bold text-3xl">
          <span onClick={redirect} className='text-green-700 hover:cursor-pointer'>&lt;</span>
          <span onClick={redirect} className=' hover:cursor-pointer' >Pass</span>
          <span onClick={redirect} className=' text-green-700 hover:cursor-pointer'>OP/&gt;</span>
        </div>
        <ul >
          <li className='flex gap-12'>
            <a className="text-black hover:font-bold" href="/">Home</a>
            <a className="text-black hover:font-bold" href="#">About</a>
            <a className="text-black hover:font-bold" href="#">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
