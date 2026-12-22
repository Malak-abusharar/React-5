import { Outlet } from "react-router";
import Appbar from 'compnent/Appbar';
import Drawerr from "compnent/Drawerr";
import { Box, Container, Typography } from "@mui/material";
const drawerWidth = 240;
export default function Root() {
  return (
    <div>
<Appbar drawerWidth={drawerWidth}/>
<Drawerr drawerWidth={drawerWidth}/>
    <Box component="main"
    sx={{ml:`${drawerWidth}px`, display:"flex", justifyContent:"center", mt:"50px"}}>
         <Outlet />
    </Box>
    </div>
  )
}