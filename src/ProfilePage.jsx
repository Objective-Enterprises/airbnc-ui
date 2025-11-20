import { useEffect, useState } from 'react'
import axios from 'axios'

export default function ProfilePage() {
  const [firstName, setFirstName] = useState('')
  const [surname, setSurname] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')
  const [isHost, setIsHost] = useState(false)
  const [avatar, setAvatar] = useState('')
  const [user, setUser] = useState()
  console.log('user', user)

  useEffect(() => {
    async function initialise() {
      const url = 'https://pt-be-airbnc-51jq.onrender.com/api/users/1'
      const response = await axios.get(url)
      setUser(response.data.user)
    }
    initialise()
  }, [])
  return (
    <>
      <div className='profile-header'>
        <h2>{user?.first_name} {user?.surname}</h2>
        <img src={user?.avatar} />
      </div>
      <form>
        <table>
          <tr>
            <td>
              <label className='profile-label'>First Name</label>
            </td>
            <td className='profile-input'>
              <input
                className='profile-input'
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label className='profile-label'>Surname</label>
            </td>
            <td className='profile-input'>
              <input
                className='profile-input'
                value={surname}
                onChange={e => setSurname(e.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label className='profile-label'>Email</label>
            </td>
            <td className='profile-input'>
              <input
                className='profile-input'
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label className='profile-label'>Telephone</label>
            </td>
            <td className='profile-input'>
              <input
                className='profile-input'
                value={telephone}
                onChange={e => setTelephone(e.target.value)}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label className='profile-label'>Is Host</label>
            </td>
            <td className='profile-input'>
              <input
                type="checkbox"
                checked={isHost}
                onChange={e => setIsHost(e.target.checked)}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label className='profile-label'>Avatar</label>
            </td>
            <td className='profile-input'>
              <input
                className='profile-input'
                value={avatar}
                onChange={e => setAvatar(e.target.value)}
              />
            </td>
          </tr>
        </table>
        <button type="submit">Submit</button>
      </form >
    </>
  )
}