export function ListName({ listName, setListName }) {
  return (
    <div className="list-name">
      <h1>Shopping List</h1>
      <input
        type="text"
        onChange={(event) => {
          setListName(event.target.value);
        }}
        value={listName}
        placeholder="Enter the name of the list"
      />
    </div>
  );
}