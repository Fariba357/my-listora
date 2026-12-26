import { calculateTotal } from "./calculateTotal";

export function Total({ items }) {
    let total = calculateTotal(items);

    return (
        
        <div>Total Expenses: {total}</div>
    );
}