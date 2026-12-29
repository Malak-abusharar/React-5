import { IconButton, useTheme} from '@mui/material';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import PaidIcon from '@mui/icons-material/Paid';
import AddIcon from '@mui/icons-material/AddCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { useLocation, useNavigate } from "react-router";
import { Brightness4, Brightness7 } from '@mui/icons-material';

export default function Drawerr({hideDrawer, Display, drawerWidth, setMyMode, typeDrawer}) {
  const locate = useLocation();
  console.log(locate.pathname);
   let navigate = useNavigate();
   const theme = useTheme();
  return (
<Drawer
        sx={{
          display: {xs: Display, sm:"block"},
          width: `${drawerWidth}px`,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width:  `${drawerWidth}px`,
            boxSizing: 'border-box',
          },
        }}
        variant= {typeDrawer}
        anchor="left"
        open={true}
onClose={() => {
hideDrawer()
}}
      >
          <List>
              <ListItem disablePadding
              sx={{display:"flex", justifyContent:"center", mb:"15px"}}>
              <IconButton color="inherit"
onClick={() => {
  localStorage.setItem("currentMode", theme.palette.mode === "dark" ? "light" : "dark")
 setMyMode(theme.palette.mode === "light" ? "dark" : "light")}}>
{theme.palette.mode === 'dark' ? <Brightness7 sx={{color: "yellow"}}/> : <Brightness4 />}
</IconButton>
</ListItem>
        <Divider />
          <ListItem disablePadding
          sx={{
// @ts-ignore
          bgcolor:locate.pathname === "/"? theme.palette.malak.main : null}}>
            <ListItemButton onClick={() => {
              navigate("/")
            }
            }>
              <ListItemIcon>
                <PaidIcon />
              </ListItemIcon>
              <ListItemText primary="Expenese" />
            </ListItemButton>
          </ListItem>
            <ListItem disablePadding
            sx={{bgcolor: locate.pathname === "/add"?
// @ts-ignore
theme.palette.malak.main : null} }>
            <ListItemButton onClick={() => {
              navigate("add")
            }
            }>
              <ListItemIcon>
                <AddIcon />
              </ListItemIcon>
              <ListItemText primary="Add" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <AccountCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                < LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
          </List>
      </Drawer>
  )
}
