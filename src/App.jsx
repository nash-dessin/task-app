import Welcome from "./welcome"
import Profile from "./Profile"
import Counter from "./Counter"
import { TodoList } from "./TodoList"
import LoginForm from "./LoginForm"
import Register from "./Registering"
import LoginEmail from "./LoginPage"
import { UserList } from "./UserList"
import UserProfile from "./UserProfile"
import Navbar from "./Navbar"
import { useState } from "react"
import Home from "./Home"
import { UserProvider } from "./context/UserContext"
import { ThemeProvider, useTheme } from "./context/ThemeContext"



function App() {

  const [user, setUser] = useState({
    name: "Jane",
    role: "admin",
    age: 13,
    unreadNotifications: 4
  });

  const handleLogin = () => {
    setUser({
      name: "Doe",
      role: "user",
      age: 13,
      unreadNotifications: 2
    });

    const handleLogout = () => {
      setUser(null)
    }
  }
  return (
    < >
      <ThemeProvider>
        <UserProvider>

          <Navbar />
          <UserList />
          <UserProfile userID={10} />
          <Counter />
          <button onClick={() => setUser(null)}>Set State</button>
        </UserProvider>
      </ThemeProvider>
    </>

  )
}

export default App
