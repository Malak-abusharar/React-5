import { Outlet } from "react-router";
import Appbar from 'compnent/Appbar';
import Drawerr from "compnent/Drawerr";
import { Box, createTheme, CssBaseline} from "@mui/material";
import { useState } from "react";
import {green, teal } from "@mui/material/colors";
import { ThemeProvider } from '@mui/material/styles';
const drawerWidth = 240;
export default function Root() {
    const [mode, setMyMode] = useState(
      localStorage.getItem("currentMode") === null?
"dark" : localStorage.getItem("currentMode") === "light"?
"light" : "dark");
    const darkTheme = createTheme({
    palette: {
      // @ts-ignore
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#2196f3",
            },
          }
        : {
            // palette values for dark mode
            malak: {
              main: green[500],
            },
          }),
    },
  });
  const [Display, setDisplay] = useState("none");
  const [typeDrawer, setTypeDisplay] = useState("permanent");
  const showDrawer = () => {
      setTypeDisplay("temporary")
          setDisplay("block")
  }
    const hideDrawer = () => {
    setTypeDisplay("permanent");
setDisplay("none");
  }

  return (
    <ThemeProvider theme={darkTheme}>
          <CssBaseline />
    <div>
<Appbar drawerWidth={drawerWidth} showDrawer={showDrawer}/>
<Drawerr drawerWidth={drawerWidth} setMyMode={setMyMode} Display={Display} typeDrawer={typeDrawer} hideDrawer={hideDrawer}/>
    <Box className="border"
    component="main" 
    sx={{ml:{sm: `${drawerWidth}px` }, display:"flex", justifyContent:"center", mt:"50px"}}>
         <Outlet />
    </Box>
    </div>
    </ThemeProvider>
  )
}