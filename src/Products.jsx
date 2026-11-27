import { useState } from "react";
export const Products = (props) => {
const count = props.count
const setCount = props.setCount
const countPlus = () => {
  setCount(count+1)
}
const countMinus = () => {
  setCount(count-1)
}
    return <div>
         <button onClick={countMinus}>-</button>
           <button onClick={countPlus}>+</button>
            <div>Result: {count}</div>
    </div>
}