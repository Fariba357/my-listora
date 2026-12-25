import { useState } from "react";



export function NewListPage(){

    const [items, setItems] = useState([]);
    const [newItem, setNewItem] = useState("");
    const [newQuantity, setNewQuantity] = useState("");
    const [priceInput, setPriceInput] = useState ({});
    const[listName, setListName] = useState("");

      
    function handleAddItem(){
        if (!newItem.trim()) {
    return;
}
    setItems([...items, {
        name: newItem,
        quantity: newQuantity,
        price: "",
        status: "Not Updated"
    }]);

    setNewItem("");
    setNewQuantity("");
}



    function handlePriceInputChange(index, newPrice) {
        setPriceInput({
            ...priceInput,
            [index]:newPrice
});

}

    function handlePriceChange(index, newPrice){
        setItems(
            items.map((item, itemIndex)=>{
                if (itemIndex===index){
                    return(
                        {...item, price:newPrice})
                }else{
                    return item;
                }

            })
            
        )
        const updatedInputs = {...priceInput};
        delete updatedInputs[index];
        setPriceInput(updatedInputs);
    }


    function handleStatusChange(index, newStatus){
        setItems(
            items.map((item, itemIndex)=>{
                if (itemIndex === index){
                    return {...item, status:newStatus}
                }else{
                    return item;
                }

            })
        )
    }

    return(
        <main>
            <h1>New Shopping List</h1>
            <label>Shopping List Name: </label>
            <input type="text" onChange={(event)=>{setListName(event.target.value)}} value={listName} placeholder="Enter the name of the list" />





            <h2>Add Items</h2>
            <input type="text" value={newItem} onChange={(event)=>{
                setNewItem(event.target.value)
            }} placeholder="Enter item name" />
            <input type="text" value={newQuantity} onChange={(event)=>{setNewQuantity(event.target.value)}} placeholder="Quantity"/>
            <button onClick={handleAddItem}>Add Item</button>
            <h2>My Shopping Items</h2>

                <div>
                   {items.map((item, index)=>{
                    return(
                        <div key={item.name}>

                        <div>{item.name} {item.quantity} 
                            
                            <input type="number" onChange={(event)=>handlePriceInputChange(index, event.target.value)} value={priceInput[index] ?? item.price}/> 
                        
                        <button onClick={()=>handlePriceChange(index, priceInput[index])}>Save</button> 
                        
                        
                        <select value={item.status} onChange={(event)=> handleStatusChange(index, event.target.value)}>
                            <option>Not Updated</option>
                            <option>Bought</option>
                            <option>Missed</option>
                        </select>
                        </div>
                        </div>
                    );
                   })}

                </div>
               
               <button>Complete List</button>
        </main>

    );
}