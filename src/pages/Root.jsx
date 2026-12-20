import { Outlet } from "react-router";
import Appbar from 'compnent/Appbar';
import Drawerr from "compnent/Drawerr";
const drawerWidth = 240;
export default function Root() {
  return (
    <div>
<Appbar drawerWidth={drawerWidth}/>
<Drawerr drawerWidth={drawerWidth}/>
       <Outlet />
    </div>
  )
}
