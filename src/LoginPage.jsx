import { useState } from "react";

function LoginEmail() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState ("");

    return(
        <div>
            <label htmlFor="email">email:</label>
            <input type = "text"
            placeholder = "Enter your email..."
            required value = {email} onChange={(e) => setemail(e.target.value)} />

            <label htmlFor="password">Password</label>
            <input type="password" 
            placeholder="Enter your password..." 
            required value = {password} onChange={(e) => setPassword(e.target.value)} />

        </div>
    )
}

export default LoginEmail