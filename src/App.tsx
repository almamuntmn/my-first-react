import Book from "./Book"
import Task from "./Task"
import Todo from "./Todo"
import Users from "./Users"

function App() {

  const books:string[] = ['Math', 'History', 'Economics', 'Bangla', 'English']

  return (
    <>
      <h1>Get started</h1>
      {/* <Person name={'Cool Man'} gpa={4.5}></Person>
      <Person name={'DJ'} gpa={4.3}></Person>
      <Todo task='Read The book'></Todo>
      <Task name="Finish Module" isDone={true}></Task>
      {
        books.map(book=> <Book name={book}></Book>)
      }
       */}
       <Users></Users>
    </>
  )
}

interface PersonPropsType {
  name: string
  gpa: number
}

function Person(props: PersonPropsType) {
  console.log(props)
  return (
    <>
      <h1>I am here: {props.name}</h1>
      <h3>Gpa: {props.gpa}</h3>
      <img src="" alt="" />
    </>
  )
}

export default App
