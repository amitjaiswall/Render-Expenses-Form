import ExpenseItem from "./ExpenseItem"
export default function Expense(props){
    return(<>
    
    {props.exp.map((exps)=>{
return(
    <ExpenseItem key={exps.id} title={exps.title} date={exps.date} price={exps.price}/>
)
    })}
    </>)
}