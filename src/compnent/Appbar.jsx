import Typography from '@mui/material/Typography'
import {AppBar,Toolbar, Avatar, Link} from '@mui/material';

export default function Appbar({drawerWidth}) {
  return (
       <AppBar sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }} position="static">
       <Toolbar> 
          <Link href="/" underline="none" sx={{ flexGrow: 1, 
            "&:hover": {textDecoration:"underline", fontSize:"18px"} }} color="inherit">
              Expenses</Link>
          <Typography color="inherit" variant="body1" sx={{mr:"6px"}}>Malak</Typography>
          <Avatar alt="user image" src="./images/user.webp" />
   </Toolbar>  
      </AppBar>
  )
}
