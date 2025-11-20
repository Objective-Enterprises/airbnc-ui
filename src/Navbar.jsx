import { Link } from "react-router"

export default function Navbar () {
  return (
    <div className='navbar'>
      <Link to="/">
        <h1>AirBNC</h1>
      </Link>
      <Link to="/properties">Properties</Link>
      <Link to="/profile">Profile</Link>
    </div>
  )
}