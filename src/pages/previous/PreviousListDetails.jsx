

export function PreviousListDetails({previousListItem}){
    return(
        <>
        <main>
            <h3>Shopping Items</h3>
            {previousListItem.items.map((items, index) => {
    return (
        <div key={index}>
            {items.name} {items.quantity} {items.price} {items.status}
        </div>
    );
})}
        </main>
        </>
    );

}