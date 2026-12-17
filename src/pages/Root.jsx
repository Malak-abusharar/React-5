import Typography from '@mui/material/Typography'
import { Outlet } from "react-router";

export default function Root() {
  return (
    <div>
    <Typography gutterBottom noWrap component="h1" variant="h1" color="initial">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, quibusdam quas dignissimos pariatur eos optio non reiciendis quos itaque amet, rem officiis? Ab sequi necessitatibus similique deserunt laudantium autem quam?</Typography>
      <h1>heelo</h1>
       <Outlet />
    </div>
  )
}
