import logo2 from '../images/logo2.png'
import pt from '../images/pt.png'
const Section2 = () => {
  return (
		<div className='sec2 container'>
			<div className='moto'>
				<h3>Product Information</h3>
				<p>Our Scooter has following unique design and technology features:</p>
			</div>
			<div className='moto2'>
				<img src={logo2} alt='' />
				<div className='moto3'>
					<p>
						<img src={pt} alt='' />
						Lightweight aircraft grade aluminium frame
					</p>
					<p>
						<img src={pt} alt='' />
						Car grade lithium battery
					</p>
					<p>
						<img src={pt} alt='' />
						Self-balanced
					</p>
					<p>
						<img src={pt} alt='' />
						Plug n play
					</p>
					<p>
						<img src={pt} alt='' />
						Quick release adapter
					</p>
					<p>
						<img src={pt} alt='' />
						RFID key card
					</p>
				</div>
			</div>
		</div>
	)
}

export default Section2