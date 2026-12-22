import { IconButton, Paper } from '@mui/material'
import Typography from '@mui/material/Typography'
import CancelIcon from '@mui/icons-material/Cancel';
export default function Expeness() {
  return (
    <div>
<Paper sx={{width:"350px", display:"flex", justifyContent:"space-between", mt:"25px",
   pt:"25px", pb:"10px", position:"relative"}}>
  <Typography variant="h5" sx={{ml:"16px", fontSize:"20px"}}>Book</Typography>
  <Typography variant="h6" sx={{mr:"35px", fontSize:"20px"}}>100$</Typography>
  <IconButton sx={{position:"absolute", top:"0", right:"0"}}><CancelIcon/></IconButton>
</Paper>
<Paper sx={{width:"350px", display:"flex", justifyContent:"space-between", mt:"25px",
   pt:"25px", pb:"10px", position:"relative"}}>
  <Typography variant="h5" sx={{ml:"16px", fontSize:"20px"}}>Book</Typography>
  <Typography variant="h6" sx={{mr:"35px", fontSize:"20px"}}>100$</Typography>
  <IconButton sx={{position:"absolute", top:"0", right:"0"}}><CancelIcon/></IconButton>
</Paper>
<Paper sx={{width:"350px", display:"flex", justifyContent:"space-between", mt:"25px",
   pt:"25px", pb:"10px", position:"relative"}}>
  <Typography variant="h5" sx={{ml:"16px", fontSize:"20px"}}>Book</Typography>
  <Typography variant="h6" sx={{mr:"35px", fontSize:"20px"}}>100$</Typography>
  <IconButton sx={{position:"absolute", top:"0", right:"0"}}><CancelIcon/></IconButton>
</Paper>
    </div>
  )
}
