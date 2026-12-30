import { useState } from "react"

const DisplayBtn = ({ value, onClick, isDisabled }) => {
    return (
        <button className="cell" onClick={onClick} disabled={isDisabled}>{value}</button>
    )
}

const SudokuSolver = () => {

    const config = [
        [3, 0, 6, 5, 7, 8, 4, 0, 0], 
        [5, 2, 0, 0, 0, 0, 0, 0, 0], 
        [0, 8, 7, 0, 0, 0, 0, 3, 1], 
        [0, 0, 3, 0, 1, 0, 0, 8, 0], 
        [9, 0, 0, 8, 6, 3, 0, 0, 5],
        [0, 5, 0, 0, 9, 0, 6, 0, 0],
        [1, 3, 0, 0, 0, 0, 2, 5, 0],
        [0, 0, 0, 0, 0, 0, 0, 7, 4],
        [0, 0, 5, 2, 8, 6, 3, 0, 0]
    ]

    const [order, setOrder] = useState(config.flat());

    const handleOnClick = (index, value) => {

        console.log({index, value})

        const input = prompt("Enter the Number between (1 - 9)");
        if(input === null || input.trim() === "") return;

        const newNumb = Number(input);
        
        if(newNumb >= 0 && newNumb <= 9) {
            setOrder((prev) => {
                const updated = [...prev];
                updated[index] = newNumb;
                return updated;
            })
        }
    }

    return (

        <div className="container">
            <div className="grid" style={{
                gridTemplateColumns : `repeat(${config.length}, 1fr)`
            }}>
            {
                order.map((value, index) => {
                    return <DisplayBtn key={index} value={value} onClick={() => handleOnClick(index, value)}  />
                })
            }
            </div>
        </div>
    )
}

export default SudokuSolver
