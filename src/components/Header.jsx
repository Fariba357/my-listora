
import logo from "../assets/listora-logo.png";
import { Link } from "react-router";
import "./Header.css";

export function Header({ language, setLanguage, t }) {
    return (
        <header>
            <Link to="/">
                <img src={logo} alt={t.logoAlt} />
                {t.appName}
            </Link>

            <div className="header-right">
                <select
                    value={language}
                    onChange={(event) => {
                        setLanguage(event.target.value);
                        localStorage.setItem("language", event.target.value);
                    }}
                >
                    <option value="en">English</option>
                    <option value="fa">فارسی</option>
                </select>

                <Link to="/about" className="about-link">
                    {t.about}
                </Link>
            </div>
        </header>
    );
}
