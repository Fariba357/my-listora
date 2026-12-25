import { useState } from "react";
import {AddItem} from './AddItem';
import { MyShoppingItems } from "./MyShoppingItems";
import { ListName } from "./ListName";


export function NewListPage(){

    const [items, setItems] = useState([]);

    const [listName, setListName] = useState("");

      
   
    
    function handleAddItem(newItem, newQuantity){
    setItems([...items, {
        name: newItem,
        quantity: newQuantity,
        price: "",
        status: "Not Updated"
    }]);
}

    return(
        <main>
            <h1>New Shopping List</h1>
            <ListName listName={listName} setListName={setListName} />
            <AddItem onAddItem={handleAddItem} />
            <MyShoppingItems items={items} setItems={setItems} />

               <button>Complete List</button>
        </main>

    );
}