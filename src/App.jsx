import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState([""])

  const [name, setname] = useState('')
  const [profile, setprofile] = useState('')
  const [email, setemail] = useState('')
  const [description, setdescription] = useState('')
  
  function formHandler(e) {
    e.preventDefault()
    if (name.trim() === '') {
      console.log('Please enter your name')
    } else {
      console.log(name)
    }
    

    setname('')
  }

  const writeTitle = title.map((title, index) => {
     return <div id= 'card' key={index}>
      <img src={`${profile}`} alt="" />
      <h2>{name}</h2>
      <p>{email}</p>
      <p>{description}</p>
      
     </div>

  })
  return (<>
    <div>

      <form onSubmit={(e) => {
        formHandler(e)

      }}

      >
        <input
          type="text"
          name='name'
          placeholder='Enter your name....'
          value={name}
          required
          onChange={(e) => setname(e.target.value)}
        />

        <input
          type="text"
          name='profile'
          placeholder='Enter your profile URL....'
          value={profile}
          required
          onChange={(e) => setprofile(e.target.value)}
        />

        <input
          type="text"
          name='email'
          placeholder='Enter your email....'
          value={email}
          required
          onChange={(e) => setemail(e.target.value)}
        />

        <input
          type="text"
          name='description'
          placeholder='Enter your description....'
          value={description}
          required
          onChange={(e) => setdescription(e.target.value)}
        />
        <button>Submit</button>
      </form>
      {writeTitle}

    </div>
  </>)
}

export default App