import Header from '../components/layout/Header'
import BottomNav from '../components/layout/BottomNavbar'
import { Messages } from './Messages'
export const Main=()=>{
    return(
        <div>
<Header/>
<Messages/>
<BottomNav/>
        </div>
    )
}