interface TodoPropType {
    task: string
    time?: true
}

function Todo(props: TodoPropType){
    return <li>Task 1: {props.task}</li>
}

export default Todo;