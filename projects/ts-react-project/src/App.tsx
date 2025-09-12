function App() {

  return (
    <>
      <Todo 
        title="Hi there"
        description="chal bhai gym chalte hai!"
        done = {false}
      />
    </>
  )
}

export default App

interface TodoProp {
  title: string,
  description: string,
  done: boolean,
}

function Todo (props: TodoProp){
  return
  <div>
    <h1>
      {props.title}
    </h1>
    <h2>
      {props.description}
    </h2>

  </div>
}

