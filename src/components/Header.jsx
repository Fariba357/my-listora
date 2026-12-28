import logo from "../assets/listora-logo.png";
import { Link } from "react-router";
import "./Header.css";

export function Header() {
    return (
        <header>
            <Link to="/">
                <img src={logo} alt="My Listora logo" />
                My Listora
            </Link>

            <Link to="/about" className="about-link">
                About
            </Link>
        </header>
    );
}