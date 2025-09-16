import icon from '../images/icon.png'
import klor from '../images/klor.png'
import logo1 from '../images/logo1.png'
import a01 from '../images/01.png' 


const Section = () => {
  return (
		<div className='sec container'>
			<div className='righti'>
				<h1 className='h1'>
					LET'S RIDE <br />
					<strong>THE FUTURE.</strong>
				</h1>
				<p className='gic'>_______________________________</p>
				<p>
					Simple and sleek design with users <br />
					in mind.
				</p>
				<div className='btnkl'>
					<button>
						<img src={icon} alt='' />
						BUY NOW
					</button>
					<p className='klor'>
						Watch our video how it works <img src={klor} alt='' />
					</p>
				</div>
			</div>
			<div className='lefti'>
				<img src={logo1} alt='' />
				<p>
					<img src={a01} alt='' />
				</p>
				<div className='double-button'>
					<button className='left-btn'>
						<span className='arrow-left'>&lt;</span>
					</button>
					<button className='right-btn'>
						<span className='arrow-right'>&gt;</span>
					</button>
				</div>
			</div>




		</div>
	)
}

export default Section