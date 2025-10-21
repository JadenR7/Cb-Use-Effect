import { useState, useEffect } from 'react';
import './App.css';


function App() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState ([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const userData = await response.json()
     
      setLoading(false)
      setData(userData)
    }

    fetchData()
  }, []) 

  if (loading) {
    return <p>Loading...</p>
  }


  return (
    <>
    <div className="app">
      {
        data.map((user) => {
          return (
            <p>{user.name}</p>
          )
        })
      }
    </div>
    </>
  )
}

export default App
