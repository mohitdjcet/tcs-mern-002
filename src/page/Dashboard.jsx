import { useNavigate } from "react-router";
import { logout } from "../utils/auth";

function Dashboard(){
    const navigation = useNavigate()

    const handleLogout = () =>{
        logout()
        navigation("/login")
    }
  return(
    <div>
      <h1>Dashboard Page(Protected)</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
export default Dashboard;