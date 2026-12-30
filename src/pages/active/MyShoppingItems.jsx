
import { useState } from "react";

export function MyShoppingItems({ items, setItems, t }) {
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
      <h2>{t.myShoppingItems}</h2>

      <div className="shopping-items-header">
        <div className="header-item-details">
          <span>{t.itemName}</span>
          <span>{t.quantity}</span>
        </div>

        <span className="header-price">{t.price}</span>
        <span className="header-save"></span>
        <span className="header-status">{t.status}</span>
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
                  {t.save}
                </button>

                <select
                  value={item.status}
                  onChange={(event) =>
                    handleStatusChange(index, event.target.value)
                  }
                >
                  <option value="Not Updated">{t.notUpdated}</option>
                  <option value="Bought">{t.bought}</option>
                  <option value="Missed">{t.missed}</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
