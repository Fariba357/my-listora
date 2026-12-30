import { Link } from "react-router";


export function ActiveListSection ({ t }){
    return (
        <section>
           <h2><Link to="/active">{t.activeListTitle}</Link></h2>
<p>{t.activeListDescription}</p>
             
        </section>
    );
}