import { Outlet } from "react-router";
import Appbar from 'compnent/Appbar';
import Drawerr from "compnent/Drawerr";
import { Box, createTheme, CssBaseline} from "@mui/material";
import { useState } from "react";
import { ThemeProvider } from '@mui/material/styles';
import getDesignToknes from "styles/Theme";
import React from "react";
const drawerWidth = 240;
export default function Root() {
    const [mode, setMyMode] = useState(
      localStorage.getItem("currentMode") === null?
"dark" : localStorage.getItem("currentMode") === "light"?
"light" : "dark");

  const Theme = React.useMemo(() =>
    createTheme(getDesignToknes(mode)) , [mode]
  );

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
    <ThemeProvider theme={Theme}>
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

function getDesignTokens(mode) {
  throw new Error("Function not implemented.");
}
