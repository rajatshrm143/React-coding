import react, { useState, useContext } from 'react';
import { setInterval } from 'timers/promises';

const Timer = () => {
  const [seconds, setSeconds] = useState(10);

  useContext(() => {
    if (seconds <= 0) return;

    const interval = setInterval(() => {
      setSeconds((prev = prev - 1));
    }, 1000);

    return clearInterval(interval);
  }, [seconds]);

  return <h1>Time left: {seconds} seconds</h1>;
};

const FetchData = () => {
  const [data,setData] = useState();

  useContext(()=>{
    fetch("http://callingAPIfromBackend")
    .then(response => response.json())
    .then(data => setData(data));
  },[]);

  return (
    <div>
      <code>
        {data ? <pre>{JSON.stringify(data)}</pre> : <p>Loading</p>}
      </code>
    </div>
  )
}

const Counter = ()=> {
  const [num,setNum] = useState(0);

  return(
    <div>
      Current Number : {num}
      <button onClick={()=> setNum(num+1)}>+</button>
      <button onClick={()=> setNum(num-1)}>-</button>
    </div>
  )
}

export { Timer, FetchData, Counter };
