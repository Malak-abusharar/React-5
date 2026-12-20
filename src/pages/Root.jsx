import Typography from '@mui/material/Typography'
import { Outlet } from "react-router";
import {AppBar,Toolbar, Avatar, Link} from '@mui/material';

export default function Root() {
  return (
    <div>
       <AppBar position="static">
       <Toolbar> 
          {/* <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Expenses
          </Typography> */}
          <Link href="/" underline="none" sx={{ flexGrow: 1, 
            "&:hover": {textDecoration:"underline", fontSize:"18px"} }} color="inherit">Expenses</Link>
          <Typography color="inherit" variant="body1" sx={{mr:"6px"}}>Malak</Typography>
          <Avatar alt="user image" src="./images/user.webp" />
   </Toolbar>  
      </AppBar>

       <Outlet />
    </div>
  )
}
