import { useState } from "react";


export function MyShoppingItems ({items, setItems}){
    const [priceInput, setPriceInput] = useState ({});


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
        <>
        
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
                </>
    );
}