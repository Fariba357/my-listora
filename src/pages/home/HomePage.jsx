import { Link } from "react-router";
export function HomePage(){
    return(
        <main>
        <h1>Welcome to My Listora</h1>
        <p>Keep your shopping organized and your expenses under control.</p>

        <section>
            <h2>Start a New Shopping List</h2>
            <p>Create a list of everything you need to buy.</p>
            <Link to="/active">Active Shopping List</Link>
        </section>


        <section>
            <h2>Previous Lists</h2>
            <p>View your completed shopping lists and review your past purchases.</p>
            <Link to="/previous">View Previous Lists</Link>
        </section>


        <section>
            <h2>Total Lifetime Expenses</h2>
            <p>Keep track of your shopping expenses over time.</p>
            <div>Total Lifetime Expenses: $0.00</div>
        </section>
        
        </main>
    );
}