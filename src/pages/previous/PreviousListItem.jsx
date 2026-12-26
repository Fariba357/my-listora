import {useState} from 'react';
import { PreviousListDetails } from './PreviousListDetails';
export function PreviousListItem({previousListItem}){
    const [showDetails, setShowDetails] = useState(false);
    return(
        <>
        <h2 onClick={()=>setShowDetails(!showDetails)}>{previousListItem.listName}</h2>
        <p>{previousListItem.total}</p>
        {showDetails && (
            
        <PreviousListDetails previousListItem={previousListItem} />
        
     )}
        </>
    );
}