import { calculateTotal } from "./calculateTotal";
export function CompleteList({ items, listName, setItems, setListName, t }) {
  function handleCompleteList() {
    if (!listName.trim()) {
      alert(t.enterListNameAlert);
      return;
    }

    if (items.length === 0) {
      alert(t.addAtLeastOneItemAlert);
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
    alert(t.listSavedAlert);
  }

 return (
    <div className="complete-list">
        <button onClick={handleCompleteList}> {t.completeList}</button>
    </div>
);
}
