import "./navbar.css";
import { Link } from "react-scroll";
import { useState, useEffect } from "react";

export default function Navbar() {

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <h1 className="head">RR</h1>
            </div>

            <ul className="nav-links">
                <li>
                    <Link
                        to="home"
                        smooth={true}
                        duration={850}
                        offset={-500}
                    >
                        Home
                    </Link>
                </li>

                <li>
                    <Link
                        to="projects"
                        smooth={true}
                        duration={850}
                        offset={isMobile ? -40 : -70}
                    >
                        Projects
                    </Link>
                </li>

                <li>
                    <Link
                        to="contact"
                        smooth={true}
                        duration={850}
                        offset={-70}
                    >
                        Contact
                    </Link>
                </li>
            </ul>
        </nav>
    );
}