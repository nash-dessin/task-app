function Welcome({user}){
    return(
        <>
             <h1>Welcome to React, {user.name}</h1>
             <p> You are {user.age} years old!</p>

        </>
    )
    
}
export default Welcome;
