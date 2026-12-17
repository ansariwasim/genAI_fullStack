
import React from 'react'
import {Link} from 'react-router'

function Login() {
  return (
 <>
 <main className="min-h-screen bg-gradient-to-br from-white to-slate-100 flex items-center justify-center px-5">

  <div class="w-full max-w-[330px]">

    {/* <!-- Heading --> */}
    <div class="text-center mb-9">
      <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
        Welcome Back
      </h1>
      <p class="text-sm text-gray-500 mt-1">
        Sign in to continue
      </p>
    </div>

    {/* <!-- Login Form -->  */}
    <form class="space-y-4">

      {/* <!-- Username or Email -->  */}
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-2">
          Username or Email
        </label>

        <div class="flex items-center border border-gray-300 rounded-lg bg-white px-3 h-[36px] shadow-sm focus-within:border-indigo-500">
          
          <svg class="w-4 h-4 text-gray-400 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"
              d="M16 21v-2a4 4 0 00-8 0v2m4-10a4 4 0 100-8 4 4 0 000 8z"/>
          </svg>

          <input
            type="text"
            placeholder="Enter your username or email"
            class="w-full outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
          />
        </div>
      </div>

      {/* <!-- Password -->  */}
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-2">
          Password
        </label>

        <div class="flex items-center border border-gray-300 rounded-lg bg-white px-3 h-[36px] shadow-sm focus-within:border-indigo-500">

          <svg class="w-4 h-4 text-gray-400 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"
              d="M6 10V7a6 6 0 0112 0v3m-13 0h14v11H5V10z"/>
          </svg>

          <input
            type="password"
            placeholder="Enter your password"
            class="w-full outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
          />

          <svg class="w-4 h-4 text-gray-400 cursor-pointer ml-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"
              d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>
            <circle cx="12" cy="12" r="3" stroke-width="1.7"/>
          </svg>

        </div>
      </div>

      {/* <!-- Remember Me & Forgot Password -->  */}
      <div class="flex items-center justify-between text-xs pt-1">

        <label class="flex items-center gap-2 text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            class="w-3.5 h-3.5 accent-indigo-600 cursor-pointer"
          />
          Remember me
        </label>

        <a href="/forgot-password" class="text-indigo-700 hover:underline font-medium">
          Forgot Password?
        </a>

      </div>

      {/* <!-- Login Button -->  */}
      <button
        type="submit"
        class="w-full h-[36px] rounded-lg text-white text-sm font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-md transition duration-300">
        Log In
      </button>

    </form>

    {/* <!-- Register Link -->  */}
    <p class="text-center text-xs text-gray-600 mt-5">
      Don't have an account?
      <Link to={"/register"} class="text-indigo-700 font-medium hover:underline">
        Register
      </Link>
    </p>

  </div>

</main>
 
 </>
  )
}

export default Login