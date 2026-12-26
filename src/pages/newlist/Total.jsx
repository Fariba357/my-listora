

export function Total({ items }) {
    let total = items.reduce((total, item) => {
        return total + (Number(item.price) || 0);
    }, 0);

    return (
        <div>Total Expenses: {total}</div>
    );
}