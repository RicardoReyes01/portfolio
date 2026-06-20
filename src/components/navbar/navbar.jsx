import "./navbar.css";
import { Link } from "react-scroll";

export default function Navbar() {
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
                        offset={-70}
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