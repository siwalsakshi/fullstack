import React from 'react'
import './Book.css'

function Book(props) {
    const[count,setCount]=React.useState(0);
    function increment(){
        setCount(count+1);
        if (count > 9) {
            alert("Limit reached")
        }   
    }
    function decrement(){
        setCount(count-1);
    }
    return (
        <div id="book">
            <img src={props.image} alt="" height={100} width={100} align="center"/>
            <h2>{props.title}</h2>
            <h2>${props.price}</h2>
        <div>
            <button onClick={increment}>+</button>
            <span>{count}</span>
            <button onClick={decrement}>-</button>
        </div>
    </div>
  )
}



export default Book