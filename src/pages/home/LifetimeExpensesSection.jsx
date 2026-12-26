
export function LifetimeExpensesSection(){
        const previousLists = JSON.parse(localStorage.getItem("previousLists")) || [];

        const lifetimeTotal = previousLists.reduce((total, list) => {
            return total + list.total;
        }, 0);
    return(
        <section>
            <h2>Total Lifetime Expenses</h2>
            <p>See how much you have spent across all your completed shopping lists.</p>
            <div>Total Lifetime Expenses: {lifetimeTotal.toFixed(2)}</div>
        </section>
    );
}