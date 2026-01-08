import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SplashCursor from './bits/SplashCursor'
import Heropage from './components/heropage'
import About from './components/About'
import Twoparthero from './components/twoparthero'
function App() {
	const [count, setCount] = useState(0)
	

	return (
	<div style={{ width: '100%',  position: 'relative' }}>
	<Twoparthero/>
	<Heropage/>
	<SplashCursor/>
	</div>
	)
}

export default App
