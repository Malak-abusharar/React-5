import Typography from '@mui/material/Typography'
import {AppBar,Toolbar, Avatar, Link, IconButton} from '@mui/material';
import MenuIcon from "@mui/icons-material/Menu";
export default function Appbar({setDisplay, drawerWidth}) {
  return (
       <AppBar
  sx={{
    width: { sm: `calc(100% - ${drawerWidth}px)` },
    ml: { xs: 0, sm: `${drawerWidth}px` },
  }}
  position="static"
>
       <Toolbar> 
        <IconButton sx={{display: {sm: "none"}, color:"inherit"}}
        onClick={() => {
setDisplay("block")}}>
          <MenuIcon/></IconButton>
          <Link href="/" underline="none" sx={{ flexGrow: 1, 
            "&:hover": {textDecoration:"underline", fontSize:"18px"} }} color="inherit">
              Expenses</Link>
          <Typography color="inherit" variant="body1" sx={{mr:"6px"}}>Malak</Typography>
          <Avatar alt="user image" src="./images/user.webp" />
   </Toolbar>  
      </AppBar>
  )
}
