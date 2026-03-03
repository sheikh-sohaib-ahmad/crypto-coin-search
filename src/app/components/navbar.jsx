"use client"
import Link from "next/link"

function navbar() {
  return (
    <>
    <nav>
        <div>
            <Link href="/" className="text-5xl font-bold text-center items-center justify-center flex p-6"> Crypto Tracker</Link>
        </div>
    </nav>
    </>
  )
}

export default navbar