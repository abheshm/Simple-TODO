import { useState } from 'react'


const Counter: React.FC = () => {
    const [count, setCount] = useState(0);


    const handleAdd = () => {

    setCount(count + 1)
    }

    const handleMinus =() => {
        setCount(count - 1)
    }

    const reset = () => {
        setCount( 0 )
    }
    return (
        <div>
            <h1>Counter</h1>
            <p>"Hi welcome aboard"</p>

            <p>{count}</p>
            <button onClick={handleAdd}>Add</button>
            <button onClick={handleMinus}>Decrease</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default Counter