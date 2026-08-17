import { useReducer } from "react";

const initialState = { count : 0};

function reducer(state, action) {
    switch (action.type) {
        case 'increment': return {count: state.count +1};
        case 'decrement': return {count: state.count -1};
        case 'reset': return {count: 0};

    }
}

function Counter (){
    const [state, dispatch] = useReducer(reducer, initialState)
    return(
        <>
        <button onClick={() => dispatch({type: 'Increment'})}>+</button>
        <button onClick={() => dispatch({type: 'Reset'})}>Reset</button>
        <button onClick={() => dispatch({type: 'Decrement'})}>-</button>
        <p>Count: {state.count}</p>
        </>
    )}

export default Counter