import { useState } from "react";

function Register (){
    const [emailAddress, setEmailAddress] = useState("")
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState ("");

    return(
        <div>
            <label htmlFor="email">Email Address:</label>
            <input type = "text"
            placeholder = "Enter your email..."
            required value = {emailAddress} onChange={(e) => setEmailAddress(e.target.value)} />

            <label htmlFor="username">Username:</label>
            <input type = "text"
            placeholder = "Enter your username..."
            required value = {userName} onChange={(e) => setUserName(e.target.value)} />

            <label htmlFor="password">Password</label>
            <input type="password" 
            placeholder="Enter your password..." 
            required value = {password} onChange={(e) => setPassword(e.target.value)} />

        </div>
    )
}

export default Register