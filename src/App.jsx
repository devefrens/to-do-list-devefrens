import './App.css'
import Footer from './components/Footer/Footer'
import FormTodo from './components/FormTodo/FormTodo'
import Header from './components/Header/Header'
import ListTodo from './components/ListTodo/ListTodo'

function App() {

  function processarDado(tarefa) {
    console.log(tarefa)
  }

  return (
    <>
      <Header />
      <FormTodo onAdicionarTarefa={processarDado}/>
      <ListTodo />
      <Footer />
    </>
  )
}

export default App
