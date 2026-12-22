import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Root from "./pages/Root";
import Expeness from "./pages/Expeness";
import Add from "./pages/Add";
import { CssBaseline } from "@mui/material";
import { pink } from "@mui/material/colors";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Expeness/>}/>
      <Route path="add" element={<Add/>}/>
    </Route>
  )
);
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    // @ts-ignore
    myColor: {main:"#ef9a9a", constrastText: "#fff"},
    primary: {main: pink[500], light: pink[200]}
  },
});


function App() {
  return(
   <ThemeProvider theme={darkTheme}>
    <CssBaseline />
<RouterProvider router={router}/>
   </ThemeProvider>

  ) 

}

export default App;
