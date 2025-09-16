import './App.css';
import './Style.scss';
import Nav from './components/Nav';
import Section from './components/Section';
import Carousel from './components/Carousel';
import Section2 from './components/Section2';
import Section3 from './components/Section3';
import Footer from './components/Footer';


function App() {

  return (
		<div className='App'>
			<Nav />
			<Section />
			<Carousel />
			<Section2 />
			<Section3 />

			<Footer />

		</div>
	)
}

export default App;
