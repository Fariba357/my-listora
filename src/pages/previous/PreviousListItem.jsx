import {useState} from 'react';
import { PreviousListDetails } from './PreviousListDetails';

export function PreviousListItem({previousListItem, previousLists, setPreviousLists, index, t}){
    const [showDetails, setShowDetails] = useState(false);
    function handleDelete() {
    const confirmDelete = window.confirm(t.deleteListConfirmation);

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
        <button onClick={handleDelete}>{t.deleteList}</button>
        
        {showDetails && (
            
        <PreviousListDetails previousListItem={previousListItem} t={t} />
        
     )}
        </div>
    );
}