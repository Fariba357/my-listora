export function ListName({ listName, setListName, t}) {
  return (
    <div className="list-name">
      <h1>{t.shoppingListTitle}</h1>
      <input
        type="text"
        onChange={(event) => {
          setListName(event.target.value);
        }}
        value={listName}
        placeholder={t.listNamePlaceholder}
      />
    </div>
  );
}