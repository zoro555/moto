import React, { useState } from 'react'
import logo from '../images/logo.png'
import Popup from './Popup'
import SignupPopup from './SignupPopup'

const Nav = () => {
	const [showLogin, setShowLogin] = useState(false)
	const [showSignup, setShowSignup] = useState(false)

	return (
		<div className='nav container'>
			<div className='logo'>
				<img src={logo} alt='logo' />
			</div>
			<div className='navbar'>
				<ul>
					<li>
						<a href=''>PRODUCTS</a>
						<a href=''>GALLERY</a>
						<a href=''>CONTACT</a>
					</li>
				</ul>
			</div>
			<div className='btn'>
				<button onClick={() => setShowLogin(true)}>LOGIN</button>
				<button onClick={() => setShowSignup(true)}>SIGN UP</button>
			</div>

			{/* LOGIN POPUP */}
			<Popup isOpen={showLogin} onClose={() => setShowLogin(false)}>
				<h2>Մուտք գործել</h2>
				<input type='text' placeholder='Օգտանուն' />
				<input type='password' placeholder='Գաղտնաբառ' />
				<button>Մուտք</button>
			</Popup>

			{/*SIGNUP POPUP */}
			<SignupPopup isOpen={showSignup} onClose={() => setShowSignup(false)} />
		</div>
	)
}

export default Nav
