import { useState, useEffect } from "react";

export const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const controller = new AbortController();

        const fetchUsers = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch('https://jsonplaceholder.typicode.com/users')
                signal: controller.signal

                if(!response.ok)
                    throw new Error(`HTTP Erroor : ${response.status}`);        
                    const data = await response.json();
                    setUsers(data)
            } catch (error) {
                if (error.name !== "AbortError") (
                    setError(error.message)
                )

            } finally {
                setLoading(false)
            }
        }
    fetchUsers();
    return() => controller.abort();
    },[]);
    
    if(loading) return <p>Loading users...</p>
    if(error) return <p>Error: {error}</p>
    return (
        <><div>
            <h2>User List</h2>
        </div><ul>
                {users.map(user => (
                    <li key={user.id}>{user.name} ({user.email})</li>
                ))}
            </ul></>
    )
}