import Link from 'next/link'
import React from 'react'
import SignUpForm from './_components/signUpForm'


export default function page() {
  return (
    <div className=" bg-white p-8 border rounded-md gap-3 shadow-md w-96 flex flex-col justify-center items-center">
      <h1 className="text-center text-2xl font-bold mb-4">Sign In Page</h1>
      {/* Put SignIn form here */}
      <SignUpForm/>
      <div>
        <p>Already have account?</p>
        <Link className="underline" href={"/auth/signin"}>
            Sign In
        </Link>
      </div>
    </div>
  )
}