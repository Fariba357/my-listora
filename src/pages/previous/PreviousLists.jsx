
import {PreviousListItem} from './PreviousListItem'

export function PreviousLists({previousLists, setPreviousLists, t}){
    return(
        <div className="previous-lists">
            {previousLists.map((previousListItem, index)=>
            <PreviousListItem key={index}
            index={index}
    previousListItem={previousListItem}
    previousLists={previousLists}
    setPreviousLists={setPreviousLists}
    t={t} />
            )}
        </div>
    );

}