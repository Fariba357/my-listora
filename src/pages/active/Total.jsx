import { calculateTotal } from "./calculateTotal";

export function Total({ items, t }) {
    let total = calculateTotal(items);

    return (
        
        <div className="total-expenses">
    {t.totalExpenses} {total}
</div>
    );
}