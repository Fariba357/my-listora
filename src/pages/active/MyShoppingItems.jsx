import { useState } from "react";

export function MyShoppingItems({ items, setItems }) {
  const [priceInput, setPriceInput] = useState({});

  function handlePriceInputChange(index, newPrice) {
    setPriceInput({
      ...priceInput,
      [index]: newPrice,
    });
  }

  function handlePriceChange(index, newPrice) {
    setItems(
      items.map((item, itemIndex) => {
        if (itemIndex === index) {
          return { ...item, price: newPrice };
        } else {
          return item;
        }
      }),
    );
    const updatedInputs = { ...priceInput };
    delete updatedInputs[index];
    setPriceInput(updatedInputs);
  }

  function handleStatusChange(index, newStatus) {
    setItems(
      items.map((item, itemIndex) => {
        if (itemIndex === index) {
          return { ...item, status: newStatus };
        } else {
          return item;
        }
      }),
    );
  }

  return (
    <div className="shopping-items">
      <h2>My Shopping Items</h2>

      <div className="shopping-items-header">
    <div className="header-item-details">
        <span>Item Name</span>
        <span>Quantity</span>
    </div>

    <span className="header-price">Price</span>
    <span className="header-save"></span>
    <span className="header-status">Status</span>
</div>

      <div className="shopping-items-list">
        {items.map((item, index) => {
          return (
            <div className="shopping-item" key={item.name}>
              <div className="shopping-item-details">
                <div className="item-details">

    <span className="item-name">{item.name}</span>
    <span className="item-quantity">{item.quantity}</span>

                  </div>
                <input
                  type="number"
                  onChange={(event) =>
                    handlePriceInputChange(index, event.target.value)
                  }
                  value={priceInput[index] ?? item.price}
                />
                <button
                  onClick={() => handlePriceChange(index, priceInput[index])}
                >
                  Save
                </button>
                <select
                  value={item.status}
                  onChange={(event) =>
                    handleStatusChange(index, event.target.value)
                  }
                >
                  <option>Not Updated</option>
                  <option>Bought</option>
                  <option>Missed</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
