import React, { useEffect, useRef } from 'react';
import { gsap } from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Heropage from './heropage.jsx';
import About from './About.jsx';

gsap.registerPlugin(ScrollTrigger);

const Twoparthero = () => {
	const containerRef = useRef(null);
	const secondSectionRef = useRef(null);
	const wrapperRef = useRef(null);
	
	useEffect(() => {
		const ctx = gsap.context(() => {
			gsap.to(secondSectionRef.current, {
				yPercent: -100,
				ease: 'none',
				scrollTrigger: {
					trigger: wrapperRef.current,
					start: 'top top',
					end: 'bottom bottom',
					scrub: 1,
					pin: containerRef.current,
					pinSpacing: false,
					anticipatePin: 1
				}
			});
		}, containerRef);
		
		return () => ctx.revert();
	}, []);
	
	return (
		<div ref={wrapperRef} style={{ height: '200vh' }}>
			<div ref={containerRef} style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
				<Heropage />
				<div ref={secondSectionRef} style={{ position: 'absolute', top: '100%', left: 0, width: '100%', height: '100vh' }}>
					<About />
				</div>
			</div>
		</div>
	)
}

export default Twoparthero
