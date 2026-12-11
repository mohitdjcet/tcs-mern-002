import axios from "axios";
import { useEffect, useState } from "react";

function App(){
  const [ users, setUsers ]= useState([]);
  const [ loading, setLoading ]= useState(true);

  useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err))
      .finally(()=>setLoading(false));
  })

  if(loading) return <h3>Loading...</h3>

  return(
    <div>
      <h2>Users Data</h2>
      {
        users.map(user=>(
          <p key={user.id}>{user?.name ?? "No Value"}</p>
        ))
      }
    </div>
  )
}
export default App;