
export function LifetimeExpensesSection({ t }){
        const previousLists = JSON.parse(localStorage.getItem("previousLists")) || [];

        const lifetimeTotal = previousLists.reduce((total, list) => {
            return total + list.total;
        }, 0);
    return(
        <section>
            <h2>{t.lifetimeExpensesTitle}</h2>
<p>{t.lifetimeExpensesDescription}</p>
<div>{t.lifetimeExpensesLabel} {lifetimeTotal.toFixed(2)}</div>
        </section>
    );
}