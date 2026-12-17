import Typography from '@mui/material/Typography'
import { Outlet } from "react-router";
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/AddCircle';
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/icons-material/Menu';
export default function Root() {
  return (
    <div>
    <Typography 
    color="secondary"
   variant="h4">MUI</Typography>

   <Button sx={{display:"flex", mr:"auto", ml:"auto"}}
   endIcon={<AddIcon/>} variant="outlined" color="primary">
     click
   </Button>

   <IconButton color="success" size='large'>
     <Menu  fontSize="large"/>
   </IconButton>
       <Outlet />
    </div>
  )
}
