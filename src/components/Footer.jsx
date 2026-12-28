import './Footer.css';

export function Footer(){
    let year = new Date().getFullYear();
    return(
        <footer>
           &copy;{year} My Listora · Free to explore and use.
        </footer>

    );
}