import React, { Component } from 'react'

export default class signup extends Component {
  render() {
    return (
      <div className= 'signup'>
        <div className='card'>
             <input type='Lastname'placeholder='Enter the lastname'></input>
              <input type='name'placeholder='Enter the username'></input>
             <input type='email'placeholder='Enter the email id'></input>
             <button> Register</button>
            
        </div>
      </div>
    )
  }
}
