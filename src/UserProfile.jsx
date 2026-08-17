import { useState, useEffect } from "react";

function UserProfile({userID}) {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const controller = new AbortController();

        async function loadUser() {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userID}` , {signal: controller.signal });

                if(!response.ok)
                    {throw new Error(`HTTP Error : ${response.status}`);   
                   }     
                    const data = await response.json();
                    setUser(data)
            } catch (error) {
                if(error.name !== "AbortError") console.error(error)
            }
        }
        loadUser();
        return() => controller.abort();
    }, [userID])

    return <div> {user ? <h3>{user.name}</h3> : <p>Loading profile...</p>} </div>
}

export default UserProfile

