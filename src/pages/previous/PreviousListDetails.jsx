
export function PreviousListDetails({ previousListItem }) {
    return (
        <div className="previous-list-details">
            <h3>Shopping Items</h3>

            <div className="shopping-items-header">
                <div className="header-item-details">
                    <span>Item Name</span>
                    <span>Quantity</span>
                </div>
                <span className="header-price">Price</span>
                <span className="header-status">Status</span>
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
                                {item.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
