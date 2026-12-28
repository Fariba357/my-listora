import {useState} from 'react';
import {PreviousLists} from './PreviousLists';
import "./PreviousListsPage.css";

export function PreviousListsPage(){

  const [previousLists, setPreviousLists] = useState(() => {
    return JSON.parse(localStorage.getItem("previousLists")) || [];
});

  return (
    <main className="previous-lists-page">
        <h1>Previous Shopping Lists</h1>
        <PreviousLists
    previousLists={previousLists}
    setPreviousLists={setPreviousLists}
/>
    </main>
  );
    
}