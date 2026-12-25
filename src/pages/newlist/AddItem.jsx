import { useState } from "react";

export function AddItem({ onAddItem }){
        const [newItem, setNewItem] = useState("");
        const [newQuantity, setNewQuantity] = useState("");


         function handleAddItem(){
        if (!newItem.trim()) {
    return;
}
    onAddItem(newItem, newQuantity);

    setNewItem("");
    setNewQuantity("");
}


    return(
        <>

  <h2>Add Items</h2>

            <input type="text" value={newItem} onChange={(event)=>{
                setNewItem(event.target.value)
            }} placeholder="Enter item name" />

            <input type="text" value={newQuantity} onChange={(event)=>{setNewQuantity(event.target.value)}} placeholder="Quantity"/>
            
            <button onClick={handleAddItem}>Add Item</button>
            </>
           
    );
}