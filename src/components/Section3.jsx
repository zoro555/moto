import React, { useState } from 'react'
import logo3 from '../images/logo3.png'
import pt from '../images/pt.png'
import xar from '../images/xar.png'
import golf from '../images/golf.png'
import end from '../images/end.png'
import bin from '../images/bin.png'
import scooter from '../images/scoot.png'
import krilo from '../images/krilo.png'
import parts from '../images/parts.png'
import bleck from '../images/bleck.png'
import blue from '../images/blue.png'
import green from '../images/green.png'
import red from '../images/red.png'
import boy1 from '../images/boy1.png'
import boy2 from '../images/boy2.png'
import boy3 from '../images/boy3.png'


const Section3 = () => {
	const [slide, setSlide] = useState(0)

	const cardsPerPage = 1 
	const totalCards = 7 
	const maxSlide = Math.ceil(totalCards / cardsPerPage) - 1

	const handleNext = () => {
		setSlide(prev => (prev < maxSlide ? prev + 1 : 0)) 
	}

	const handlePrev = () => {
		setSlide(prev => (prev > 0 ? prev - 1 : maxSlide)) 
	}
  return (
		<div className='sec3 container'>
			<h3>High Efficiency Motor</h3>
			<p>
				More torque for powerful riding with 22% maximum hill climbing
				capability.
			</p>
			<div>
				<img src={logo3} alt='' />
			</div>
			<div className='sec4 container'>
				<h3>Multiple Accessories</h3>
				<p>There are multiple modes for the scooter for your multiple needs.</p>
				<div className='golf'>
					<h3 className='golfp'>Golf Bag Rock</h3>
					<p>
						<img src={pt} alt='' />
						Material : Aluminium alloy
					</p>
					<p>
						<img src={pt} alt='' />
						Color : Black
					</p>
					<p>
						<img src={pt} alt='' />
						Capacity : 45lbs
					</p>
					<p>
						<img src={pt} alt='' />
						Ease : Steady & adjustable
					</p>

					<div className='golf3'>
						<img src={xar} alt='' />
					</div>
					<div className='golf4'>
						<img src={golf} alt='' />
					</div>
				</div>
			</div>

			<div className='sec5 container'>
				<div className='secend'>
					<div className='end'>
						<img src={end} alt='' />
					</div>
				</div>
				<div className='secbin'>
					<div className='bin'>
						<img src={bin} alt='' />
					</div>
				</div>
				<div className='sec5p'>
					<h3 className='golfp'>Shopping Rack</h3>
					<p>
						<img src={pt} alt='' />
						Material : Aluminium alloy
					</p>
					<p>
						<img src={pt} alt='' />
						Color : Black
					</p>
					<p>
						<img src={pt} alt='' />
						Capacity : 45lbs
					</p>
					<p>
						<img src={pt} alt='' />
						Ease : Quick & adjustable
					</p>
				</div>
			</div>
			<button className='sec5btn'>More Accessories Coming Soon</button>

			<div className='sec6 container'>
				<div>
					<h3>Gallery</h3>
					<p>
						View gallery of our products and make yourself satisfied with our
						creation.
					</p>
				</div>
				<div className='ibt'>
					<img src={scooter} alt='' />
					<p>Scooter</p>
				</div>
				<div className='sec6btn'>
					<button>Battery Images</button>
					<button>Spare Parts Images</button>
					<button>Charging Cable Images</button>
				</div>
				<div className='img2'>
					<div className='krilo'>
						<img src={krilo} alt='' />
						<p>Built Quality</p>
					</div>
					<div className='parts'>
						<img src={parts} alt='' />
						<p>Parts</p>
					</div>
				</div>
			</div>

			<div className='mini'>
				<h3>Colors</h3>
				<p>Checkout our products colors.</p>
			</div>
			<div className='sec7 container'>
				<div className='sec7min'>
					<div className='colors'>
						<div>
							<img src={bleck} alt='' />
						</div>
						<div>
							<img src={blue} alt='' />
						</div>
						<div>
							<img src={green} alt='' />
						</div>
						<div>
							<img src={red} alt='' />
						</div>
					</div>
				</div>
			</div>
			<div className='sec8 container'>
				<h2>Testimonials</h2>
				<div className='slider-window'>
					<div
						className='slider-track'
						style={{ transform: `translateX(-${slide * 100}%)` }}
					>
						<div className='card'>
							<p>“Очень круто, быстро и качественно!”</p>
							<img src={boy1} alt='1' />
							<p className='name'>Алексей</p>
							<p className='title'>CEO Orion</p>
						</div>
						<div className='card'>
							<p>“Очень круто, быстро и качественно!”</p>
							<img src={boy1} alt='1' />
							<p className='name'>Алексей</p>
							<p className='title'>CEO Orion</p>
						</div>
						<div className='card'>
							<p>“Очень круто, быстро и качественно!”</p>
							<img src={boy1} alt='1' />
							<p className='name'>Алексей</p>
							<p className='title'>CEO Orion</p>
						</div>
						<div className='card'>
							<p>“Спасибо за работу! Всё чётко.”</p>
							<img src={boy2} alt='2' />
							<p className='name'>Мария</p>
							<p className='title'>CMO Vega</p>
						</div>
						<div className='card'>
							<p>“Спасибо за работу! Всё чётко.”</p>
							<img src={boy2} alt='2' />
							<p className='name'>Мария</p>
							<p className='title'>CMO Vega</p>
						</div>
						<div className='card'>
							<p>“Спасибо за работу! Всё чётко.”</p>
							<img src={boy2} alt='2' />
							<p className='name'>Мария</p>
							<p className='title'>CMO Vega</p>
						</div>
						<div className='card'>
							<p>“Рекомендую, очень понравилось!”</p>
							<img src={boy3} alt='3' />
							<p className='name'>Денис</p>
							<p className='title'>Founder Nova</p>
						</div>
						<div className='card'>
							<p>“Рекомендую, очень понравилось!”</p>
							<img src={boy3} alt='3' />
							<p className='name'>Денис</p>
							<p className='title'>Founder Nova</p>
						</div>
						<div className='card'>
							<p>“Рекомендую, очень понравилось!”</p>
							<img src={boy3} alt='3' />
							<p className='name'>Денис</p>
							<p className='title'>Founder Nova</p>
						</div>
					</div>
				</div>

				<div className='cardbtn'>
					<button className='leftbtn' onClick={handlePrev}>
						&lt;
					</button>
					<button className='rightbtn' onClick={handleNext}>
						&gt;
					</button>
				</div>
			</div>
			
			<div className='sec9'>
				<div>
					<h2>Subscribe To Newsletter</h2>
					<p>Subscribe to our newsletter to get amazing offers in future.</p>
				</div>
				<div className='sec9btn'>
					<input type='text' placeholder='Enter your email.' />
					<button>Get start</button>
				</div>
			</div>
		</div>
	)
}

export default Section3