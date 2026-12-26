import { Link } from "react-router";


export function ActiveListSection (){
    return (
        <section>
           <h2><Link to="/active">Open or start a shopping list.</Link></h2> 
            <p>Manage your shopping items, update prices, and keep track of your expenses in one place.</p>
             
        </section>
    );
}