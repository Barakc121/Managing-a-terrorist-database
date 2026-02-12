import './search.css'
import { data } from '../Terrorists/data';

function Search({ terrorists ,filter}) {
 console.log(filter)
        const terorists = data.filter((e) => {
            console.log(e.name.includes(`${filter}`))
         return   e.name.includes(filter) || +filter === e.attacksCount})
        console.log(terorists)
      
  return (
    <div>
      



    </div>
  )
}

export default Search;