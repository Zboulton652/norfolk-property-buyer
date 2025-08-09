'use client';
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function AdminLoginPage(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form className="w-full max-w-sm space-y-3" onSubmit={async(e)=>{e.preventDefault(); await signIn('credentials',{ email, password, callbackUrl:'/admin' });}}>
        <h1 className="text-2xl font-bold">Admin Login</h1>
        <input className="w-full border rounded p-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border rounded p-3" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full rounded bg-teal-600 text-white py-2">Sign in</button>
      </form>
    </div>
  );
}
