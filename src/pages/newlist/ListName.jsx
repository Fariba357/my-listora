export function ListName({ listName, setListName }) {
  return (
    <>
      <label>Shopping List Name: </label>
      <input
        type="text"
        onChange={(event) => {
          setListName(event.target.value);
        }}
        value={listName}
        placeholder="Enter the name of the list"
      />
    </>
  );
}
