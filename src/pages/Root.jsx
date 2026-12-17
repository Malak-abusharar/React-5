import { Outlet } from "react-router";
export default function Root() {
  return (
    <div>
      <p>hello</p>
       <Outlet />
    </div>
  )
}
