import { useState } from "react";
import { AddItem } from "./AddItem";
import { MyShoppingItems } from "./MyShoppingItems";
import { ListName } from "./ListName";
import { Total } from "./Total";
import { calculateTotal } from "./calculateTotal";
import { CompleteList } from "./CompleteList";

export function NewListPage() {
  const [items, setItems] = useState([]);

  const [listName, setListName] = useState("");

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



  function handleCompleteList() {
    if (!listName.trim()) {
    alert("Please enter a shopping list name.");
    return;
}

if (items.length === 0) {
    alert("Please add at least one item.");
    return;
}


    let total = calculateTotal(items);
    let previousLists = JSON.parse(localStorage.getItem("previousLists")) || [];

    let completedList = {
      listName: listName,
      items: items,
      total: total,
    };

    previousLists.push(completedList);

    localStorage.setItem("previousLists", JSON.stringify(previousLists));

    setItems([]);
    setListName("");
    alert("Your shopping list has been saved successfully!");
  }



  return (
    <main>
      <h1>New Shopping List</h1>
      <ListName listName={listName} setListName={setListName} />
      <AddItem onAddItem={handleAddItem} />
      <MyShoppingItems items={items} setItems={setItems} />
      <Total items={items} />
      <CompleteList onComplete={handleCompleteList}
      />
    </main>
  );
}
