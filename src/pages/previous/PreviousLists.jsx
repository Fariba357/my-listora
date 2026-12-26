
import {PreviousListItem} from './PreviousListItem'

export function PreviousLists({previousLists, setPreviousLists}){
    return(
        <main>
            {previousLists.map((previousListItem, index)=>
            <PreviousListItem key={index}
            index={index}
    previousListItem={previousListItem}
    previousLists={previousLists}
    setPreviousLists={setPreviousLists} />
            )}
        </main>
    );

}