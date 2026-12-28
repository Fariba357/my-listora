import {useState} from 'react';
import { PreviousListDetails } from './PreviousListDetails';
export function PreviousListItem({previousListItem, previousLists, setPreviousLists, index}){
    const [showDetails, setShowDetails] = useState(false);
    function handleDelete() {
    const confirmDelete = window.confirm("Are you sure you want to delete this shopping list?");

    if (!confirmDelete) {
        return;
    }

    const updatedLists = previousLists.filter((list, listIndex) => {
        return listIndex !== index;
    });

    setPreviousLists(updatedLists);

    localStorage.setItem("previousLists", JSON.stringify(updatedLists));
}
    return(
        <div className="previous-list-item">
        <h2 onClick={()=>setShowDetails(!showDetails)}>{previousListItem.listName}</h2>
        <p>{previousListItem.total}</p>
        <button onClick={handleDelete}>Delete List</button>
        
        {showDetails && (
            
        <PreviousListDetails previousListItem={previousListItem} />
        
     )}
        </div>
    );
}