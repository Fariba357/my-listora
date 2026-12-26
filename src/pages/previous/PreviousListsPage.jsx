import {useState} from 'react';
import {PreviousLists} from './PreviousLists';

export function PreviousListsPage(){

  const [previousLists, setPreviousLists] = useState(() => {
    return JSON.parse(localStorage.getItem("previousLists")) || [];
});

  return (
    <main>
        <h1>Previous Shopping Lists</h1>
        <PreviousLists
    previousLists={previousLists}
    setPreviousLists={setPreviousLists}
/>
    </main>
  );
    
}