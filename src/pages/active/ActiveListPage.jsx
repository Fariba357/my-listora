import { useState, useEffect } from "react";
import { AddItem } from "./AddItem";
import { MyShoppingItems } from "./MyShoppingItems";
import { ListName } from "./ListName";
import { Total } from "./Total";
import { ShareList } from "./ShareList";
import { CompleteList } from "./CompleteList";
import './ActiveListPage.css';


export function ActiveListPage() {
  const [listName, setListName] = useState(() => {
    return localStorage.getItem("activeListName") || "";
  });

  const [items, setItems] = useState(() => {
    return JSON.parse(localStorage.getItem("activeItems")) || [];
  });

  useEffect(() => {
    localStorage.setItem("activeItems", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("activeListName", listName);
  }, [listName]);

  function handleAddItem(newItem, newQuantity) {
    setItems([
      ...items,
      {
        name: newItem,
        quantity: newQuantity,
        price: "",
        status: "Not Updated",
      },
    ]);
  }

  return (
    <main className="active-list-page">
      <ListName listName={listName} setListName={setListName} />
      <AddItem onAddItem={handleAddItem} />
      <MyShoppingItems items={items} setItems={setItems} />
      <Total items={items} />
      <div className="list-actions">
      <ShareList listName={listName} items={items} />
      <CompleteList
        items={items}
        listName={listName}
        setItems={setItems}
        setListName={setListName}
      />
      </div>
    </main>
  );
}
