import React from 'react'
import { useAuth } from '../context/AuthContext'
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import '../index.css'

function Profile() {
  const { currentUser } = useAuth();

  const handleSignout = (e) => {
    e.preventDefault()
    return signOut(auth)
  }

  return (
    <div className='profile-container'>
      <div className="profile-card">
        <div className="profile-avatar">
          <img src="#" alt="" />
        </div>
        <div className="profile-name"><h2>{currentUser?.email.slice(0, 9)}</h2></div>

        <div className="userbio">
          <textarea name="bio" placeholder='your bio' id="bio"></textarea>
        </div>
        <div className="accinfo">
          <h2>account information</h2>
          <input type="text" className='form-input dis' disabled value={currentUser?.email} />
          <input type="password" className='form-input' disabled value="••••••••" />
        </div>
        <div className="logout-btn">
          <button onClick={handleSignout}>signout</button>
        </div>
      </div>

    </div>
  )
}

export default Profile