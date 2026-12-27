import { Outlet } from "react-router";
import Appbar from 'compnent/Appbar';
import Drawerr from "compnent/Drawerr";
import { Box, Container, createTheme, CssBaseline, Typography } from "@mui/material";
import { useState } from "react";
import { pink } from "@mui/material/colors";
import { ThemeProvider } from '@mui/material/styles';
const drawerWidth = 240;
export default function Root() {
    const [myMode, setMyMode] = useState(
      localStorage.getItem("currentMode") === null?
"dark" : localStorage.getItem("currentMode") === "light"?
"light" : "dark");
    const darkTheme = createTheme({
    palette: {
      // @ts-ignore
      mode: myMode,
      // @ts-ignore
      myColor: {main:"#ef9a9a", constrastText: "#fff"},
      primary: {main: pink[500], light: pink[200]}
    },
  });
  return (
    <ThemeProvider theme={darkTheme}>
          <CssBaseline />
    <div>
<Appbar drawerWidth={drawerWidth}/>
<Drawerr drawerWidth={drawerWidth} setMyMode={setMyMode}/>
    <Box component="main"
    sx={{ml:`${drawerWidth}px`, display:"flex", justifyContent:"center", mt:"50px"}}>
         <Outlet />
    </Box>
    </div>
    </ThemeProvider>
  )
}