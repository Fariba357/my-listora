
export function PreviousListDetails({ previousListItem, t }) {
    return (
        <div className="previous-list-details">
            <h3>{t.myShoppingItems}</h3>

            <div className="shopping-items-header">
                <div className="header-item-details">
                    <span>{t.itemName}</span>
                    <span>{t.quantity}</span>
                </div>
                <span className="header-price">{t.price}</span>
                <span className="header-status">{t.status}</span>
            </div>

            <div className="shopping-items-list">
                {previousListItem.items.map((item, index) => (
                    <div className="shopping-item" key={index}>
                        <div className="shopping-item-details">
                            <div className="item-details">
                                <span className="item-name">
                                    {item.name}
                                </span>
                                <span className="item-quantity">
                                    {item.quantity}
                                </span>
                            </div>

                            <span className="item-price">
                                {item.price}
                            </span>

                            <span className="item-status">
    {item.status === "Not Updated"
        ? t.notUpdated
        : item.status === "Bought"
        ? t.bought
        : t.missed}
</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
