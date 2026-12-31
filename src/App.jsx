import "./App.css"
import SudokuSolver from "./Components/SudokuSolver"
import { ToastContainer } from "react-toastify"

const App = () => {

  return (

      <div className="App">
        <h1>Sudoku Solver</h1>

        <SudokuSolver />
        <ToastContainer />
      </div>
  )
}

export default App
