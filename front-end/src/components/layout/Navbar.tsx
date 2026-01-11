import Link from 'next/link'

function Navbar() {
  return (
    <nav className="bg-gray-800 py-4 text-white">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          Home
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
