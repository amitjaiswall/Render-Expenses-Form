
import { useState } from "react";
import ExpenseForm from "./ExpenseForm";

export default function NoteBook(props){
const[isEdit,setIsEdit]=useState(false)

const buttonClickHandler=()=>{
    setIsEdit(true)
}



const saveHandler=(data)=>{
    const mod_data={...data,id:Math.random().toString()}
props.liftstate(mod_data)
setIsEdit(false)
console.log("hii")
}

const canceHandler=()=>{
    setIsEdit(false)
}

return(
    <>
    
    {isEdit===false && (<button type="button" onClick={buttonClickHandler}>Add</button>)}
    {isEdit===true && 
    
    (<ExpenseForm  onLiftState={saveHandler} onCancel={canceHandler} />)
    
    }
    </>
)
}