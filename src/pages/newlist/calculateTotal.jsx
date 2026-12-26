export function calculateTotal(items) {
    
    return items.reduce((total, item) => {
        return total + (Number(item.price) || 0);
    }, 0);
}