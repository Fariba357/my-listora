import { calculateTotal } from "./calculateTotal";
export function CompleteList({ items, listName, setItems, setListName }) {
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
    localStorage.removeItem("activeItems");
    localStorage.removeItem("activeListName");
    alert("Your shopping list has been saved successfully!");
  }

 return (
    <div className="complete-list">
        <button onClick={handleCompleteList}>Complete List</button>
    </div>
);
}
