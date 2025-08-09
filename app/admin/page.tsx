import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/shared";
import Link from "next/link";

export default async function AdminPage(){
  const session = await getServerSession(authOptions);
  if(!session) return (<div className="p-6">Not authorized. <Link href="/admin/login" className="text-teal-700 underline">Login</Link></div>);
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Admin</h1>
      <p className="mb-6">Create a new post:</p>
      <Link href="/admin/write" className="rounded bg-teal-600 text-white px-4 py-2">New Post</Link>
    </div>
  );
}
