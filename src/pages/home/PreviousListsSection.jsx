import { Link } from "react-router";

export function PreviousListsSection({ t }){
    return(
        <section>
   <h2><Link to="/previous">{t.previousListsTitle}</Link></h2>
<p>{t.previousListsDescription}</p>
     
    </section>
    );
}