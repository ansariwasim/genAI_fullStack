
import React from 'react'
import {useNavigate, Link} from 'react-router'

function Register() {

  const navigate = useNavigate()

const submitHandler = (ele) => {
 ele.preventDefault()
 console.log(ele.target)
}


  return (
<>

<main className="min-h-screen bg-gradient-to-br from-white to-slate-300 flex items-center justify-center px-5">

  <div className="w-full max-w-[330px]">

    {/* <!-- Heading --> */}
    <div className="text-center mb-9">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
        Create Account
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Register to get started
      </p>
    </div>

  {/* Register Form  */}
    <form onSubmit={submitHandler} className="space-y-4">

      {/* <!-- Username --> */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Username
        </label>

        <div className="flex items-center border border-gray-300 rounded-lg bg-white px-3 h-[36px] shadow-sm focus-within:border-indigo-500">
          <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"
              d="M16 21v-2a4 4 0 00-8 0v2m4-10a4 4 0 100-8 4 4 0 000 8z"/>
          </svg>

          <input
            type="text"
            placeholder="Enter your username"
            className="w-full outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
          />
        </div>
      </div>

      {/* <!-- Email --> */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Email
        </label>

        <div className="flex items-center border border-gray-300 rounded-lg bg-white px-3 h-[36px] shadow-sm focus-within:border-indigo-500">
          <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"
              d="M3 6l9 7 9-7M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"/>
          </svg>

          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
          />
        </div>
      </div>

      {/* <!-- Password --> */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Password
        </label>

        <div className="flex items-center border border-gray-300 rounded-lg bg-white px-3 h-[36px] shadow-sm focus-within:border-indigo-500">
          <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"
              d="M6 10V7a6 6 0 0112 0v3m-13 0h14v11H5V10z"/>
          </svg>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
          />

          <svg className="w-4 h-4 text-gray-400 cursor-pointer ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"
              d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>
            <circle cx="12" cy="12" r="3" stroke-width="1.7"/>
          </svg>
        </div>
      </div>

      {/* <!-- Register Button --> */}
      <button
        type="submit"
        className="w-full h-[36px] rounded-lg text-white text-sm font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-md transition duration-300">
        Register
      </button>

    </form>

    {/* <!-- Login Link --> */}
    <p className="text-center text-xs text-gray-600 mt-5">
      Already have an account?
      <Link  to={"/login"} className="text-indigo-700 font-medium hover:underline">
        Sign In
      </Link>
    </p>

  </div>

</main>


</>
  )
}

export default Register