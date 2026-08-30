import Todo from "./Todo"

function App() {

  return (
    <>
      <h1>Get started</h1>
      <Person name={'Cool Man'} gpa={4.5}></Person>
      <Person name={'DJ'} gpa={4.3}></Person>
      <Todo task='Read The book'></Todo>
    </>
  )
}

interface PersonPropsType {
  name: string
  gpa: number
}

function Person(props: PersonPropsType){
  console.log(props)
  return(
    <>
    <h1>I am here: {props.name}</h1>
    <h3>Gpa: {props.gpa}</h3>
    <img src="" alt="" />
    </>
  )
}

export default App
