

export default function ExpenseItem(props){
    return(<>
    <ul>
        <li>{props.title}</li>
        <li>{props.date}</li>
        <li>{props.price}</li>
    </ul>
    </>)
}