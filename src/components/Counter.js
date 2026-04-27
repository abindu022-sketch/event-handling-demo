import React,{useState} from 'react';
import CounterButton from './CounterButton';
function Counter() {
    const [count, setCount] = useState(0);
    const handleReset = () => {
        setCount(0);
    };

    //Method 1: function that accepts different amounts
     const handleChangeBy = (amount) => {
        setCount(prevCount => prevCount + amount);
     };

     // Method 2: Higher-order function approach
        const createChangeHandler = (amount) => () => {
            setCount(prevCount => prevCount + amount);
        };

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h2>Counter with Custom Amounts</h2>

            <div style={{ fontSize: '2rem', margin: '20px', color: count < 0 ? 'red' : 'black' }}>
                Count:{count}
            </div>
                <div style={{marginBottom: '10px'}}>
                    <h3>Quick Change</h3>
                        <CounterButton 
                            onButtonClick={() => handleChangeBy(1)} 
                            color="lightgreen">+1
                        </CounterButton>
                        <CounterButton 
                            onButtonClick={() => handleChangeBy(5)} 
                            color="green">+5
                        </CounterButton>
                        <CounterButton 
                            onButtonClick={() => handleChangeBy(10)} 
                            color="darkgreen">+10
                        </CounterButton>
                </div>

                    <div>
                        <CounterButton 
                            onButtonClick={() => handleChangeBy(-1)} 
                            color="orange">-1
                        </CounterButton>
                        <CounterButton 
                            onButtonClick={() => handleChangeBy(-5)} 
                            color="red">-5
                        </CounterButton>
                        <CounterButton 
                            onButtonClick={() => handleChangeBy(-10)} 
                            color="brown">-10
                        </CounterButton>
                    </div>

                    <div >
                        <CounterButton 
                            onButtonClick={handleReset} 
                            color="gray">Reset
                        </CounterButton>
                        <CounterButton 
                            onButtonClick={createChangeHandler(25)} 
                            color="purple">
                            +25 (HOF)
                        </CounterButton>
                    </div>
        </div>
    );

}

export default Counter;