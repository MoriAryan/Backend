
import { useState } from 'react'
import './App.css'
import axios from 'axios'
import {useEffect} from 'react'



function App() {
  const [Users, setUsers] = useState([]);

  useEffect(()=>{
    axios.get('http://localhost:8184/api/users')
    .then((response)=>{
      console.log(response)
      setUsers(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  })

  return (
    <>
      <a href="http://localhost:5173/"><h1>MeTube</h1></a>
      <div className='users'>
        <div className='user'>
          <div id="coverImage"></div>
          <div id="avatar"></div>
          <div className='details'>
            Name: Sample
            Email: sample@gmail.com
          </div>
        </div>

        {
          Users?.map((user,index)=>(
            <div className='user' key={user._id}>
              <div className="coverImage">
                <img src={user.coverImage} alt="" />
              </div>
              <div className='mainContent'>
                <div className="avatar">
                  <img src={user.avatar} alt="" />
                </div>
                <div className='details'>
                  <div className='fullName'>{user.fullName}</div>
                  <div className='username'>{user.username}</div>
                  <div className='email'>{user.email}</div>
                </div>
              </div>
            </div>
          ))

        }
      </div>

    </>
  )
}

export default App