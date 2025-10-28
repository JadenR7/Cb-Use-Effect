import { useState, useEffect } from 'react';
import './App.css';

//shows the name of the people in the CB 202 room
function App() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect (() => {
    const fetchData = async () => {
      const response = await fetch ('https://api.jsonbin.io/v3/b/69013c56d0ea881f40c33b83')
      const data = await response.json()
      console.log(response)
      console.log(data)

      setUsers(data.record.users)
      setIsLoading(false)
    }

    fetchData()

  }, [])

  if (isLoading) return <p>Loading...</p>

  return (
    <>
     {users.map((user) => {
      return <h1>{user.name}</h1> 
     } )}
      {users.map((user) => {
      return <h1>{user.age}</h1> 
     } )}
     
    </>
  )
}

export default App
