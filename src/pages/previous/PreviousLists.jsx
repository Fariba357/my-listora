
import {PreviousListItem} from './PreviousListItem'

export function PreviousLists({previousLists}){
    return(
        <main>
            {previousLists.map((previousListItem, index)=>
            <PreviousListItem key={index} previousListItem={previousListItem} />
            )}
        </main>
    );

}