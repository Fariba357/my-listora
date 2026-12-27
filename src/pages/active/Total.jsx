import { calculateTotal } from "./calculateTotal";

export function Total({ items }) {
    let total = calculateTotal(items);

    return (
        
        <div className="total-expenses">
    Total Expenses: {total}
</div>
    );
}