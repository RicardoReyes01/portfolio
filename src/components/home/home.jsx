import './home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDownload } from '@fortawesome/free-solid-svg-icons'
import { useEffect } from 'react';

export default function Home() {
    useEffect(() => {
        const slides = document.querySelectorAll('.slide');
        if (!slides.length) return;

        let current = 0;
        let timer;

        function show(index) {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
        }

        function next() {
            current = (current + 1) % slides.length;
            show(current);
        }

        function start() {
            show(current);
            timer = setInterval(next, 4500);
        }

        start();

        return () => clearInterval(timer); // cleanup so timers don't pile up
    }, []);

    return (
        <div className="home" id="home">
            <div className="selfie-container">
                <img src="/assets/IMG_0330.JPG" class="slide"/>
                <img src="/assets/IMG_2451.jpg" class="slide"/>
                <img src="/assets/IMG_5376.jpg" class="slide"/>
                <img src="/assets/IMG_2245.jpg" class="slide"/>
                <img src="/assets/IMG_0463.JPG" class="slide"/>
                <img src="/assets/IMG_2209.JPG" class="slide"/>
            </div>            
            <div className="home-content">
                <h1>PORTFOLIO</h1>
                <p>Hello, I'm Ricardo Reyes, Spring 2026 graduate from TAMUK and passionate full stack developer.</p>
                <p></p>
                <div className='homeButton'>
                    <button>
                        <FontAwesomeIcon icon={faDownload} />
                        Download Resume
                    </button>
                    <button>View Projects</button>
                </div>
            </div>
        </div>
    );
}