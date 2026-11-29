import { useNavigate } from "react-router";
import { login } from "../utils/auth";

export default function Login(){
    const navigate = useNavigate()

    const handleClick = () =>{
        login()
        navigate("/dashboard")
    }
    return (
        <div>
            <h2>Login Page</h2>
            <button onClick={handleClick}>Login</button>
        </div>
    )
}