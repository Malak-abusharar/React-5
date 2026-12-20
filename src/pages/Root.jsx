import Typography from '@mui/material/Typography'
import { Outlet } from "react-router";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from '@mui/material';

export default function Root() {
  return (
    <div>
       <AppBar position="static">
       <Toolbar> 
          {/* <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Expenses
          </Typography> */}
          <Link href="/" underline="none" sx={{ flexGrow: 1 }} color="inherit">Expenses</Link>
          <Button color="inherit">Login</Button>
   </Toolbar>  
      </AppBar>

       <Outlet />
    </div>
  )
}
