import { useState } from "react";

export function AddItem({ onAddItem, t}){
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
        <div className = "add-item"> 
            <input type="text" value={newItem} onChange={(event)=>{
                setNewItem(event.target.value)
            }} placeholder={t.itemNamePlaceholder} />

            <input type="text" value={newQuantity} onChange={(event)=>{setNewQuantity(event.target.value)}} placeholder={t.quantityPlaceholder}/>
            
            <button onClick={handleAddItem}>{t.addItemButton}</button>
            </div>
           
    );
}