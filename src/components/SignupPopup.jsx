import React from 'react'

const SignupPopup = ({ isOpen, onClose }) => {
	return (
		<div
			className={`popup ${isOpen ? 'show' : 'hide'}`}
			onClick={onClose}
		>
			<div className='popup-content' onClick={e => e.stopPropagation()}>
				<h2>Sign Up</h2>
				<input type='text' placeholder='Username' />
				<input type='email' placeholder='Email' />
				<input type='password' placeholder='Password' />
				<button>Register</button>
			</div>
		</div>
	)
}

export default SignupPopup
