import React from 'react'
import flogo from '../images/flogo.png'
import x from '../images/x.png'
import inst from '../images/inst.png'
import f from '../images/f.png'

const Footer = () => {
  return (
	<div className="footer container">
	<div className="logo">
	  <img src={flogo} alt="Footer image" />
	</div>
	<div className="footer-content">
	  <div className="footer-column">
		<h5>About</h5>
		<a href="#">Company</a>
		<a href="#">Teams</a>
		<a href="#">Profile</a>
		<a href="#">Careers</a>
	  </div>
	  <div className="footer-column">
		<h5>Resources</h5>
		<a href="#">Contact</a>
		<a href="#">Application</a>
		<a href="#">FAQ Features</a>
	  </div>
	  <div className="footer-column">
		<h5>Legals</h5>
		<a href="#">Copyright Privacy</a>
		<a href="#">Policy Disclaimer</a>
		<a href="#">Terms</a>
	  </div>
	  <div className="links">
		<a href="#"><img src={f} alt="Facebook" /></a>
		<a href="#"><img src={x} alt="X" /></a>
		<a href="#"><img src={inst} alt="Instagram" /></a>
	  </div>
	</div>
	<p>© Copyright 2021. All rights reserved.</p>
  </div>
  )  
}

export default Footer