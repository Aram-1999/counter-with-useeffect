import { useEffect, useState } from "react";

function AdvancedCounter() {
  const countStart = localStorage.getItem('currentCount') ? Number(localStorage.getItem('currentCount')) : 0;
  const [count, setCount] = useState(countStart);

  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([countStart]);
  const [saved, setSaved] = useState(true)

  useEffect(() => {
    setSaved(false)

    const timeId = setTimeout(() => {
      setSaved(true)
      localStorage.setItem("currentCount", count.toString());
    },1000)
    
    return () => {
      clearTimeout(timeId)
      localStorage.removeItem('currentCount')
    }
  }, [count]);

  const handleDecrement = () => {
    setCount(count - step);
    setHistory((prev) => [...prev, count - step]);
  };

  const handleIncrement = () => {
    setCount(count + step);
    setHistory((prev) => [...prev, count + step]);
  };

  const handleReset = () => {
    setCount(0);
    setHistory([0]);
    setStep(1)
  };

  return (
    <div className="mt-10">
      <p className="text-center font-semibold text-2xl">
        Current Count: {count}
      </p>
      <div className="flex justify-center mt-5">
        <button
          className="border border-2 rounded-lg p-1 mx-5 hover:cursor-pointer hover:bg-blue-300"
          onClick={handleDecrement}
        >
          Decrement
        </button>
        <button
          className="border border-2 rounded-lg p-1 mx-5 hover:cursor-pointer hover:bg-blue-300"
          onClick={handleIncrement}
        >
          Increment
        </button>
        <button
          className="border border-2 rounded-lg p-1 mx-5 hover:cursor-pointer hover:bg-blue-300"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
      <div className="text-center font-semibold text-xl mt-5">
        <label className="mx-3" htmlFor="stepInput">
          Step Value:{" "}
        </label>
        <input
          className="w-10"
          type="number"
          id="stepInput"
          value={step}
          onChange={(event) => {
            setStep(Number(event.target.value));
          }}
        />
        <p className="text-sm font-normal my-1">Use ArrowUp to increment and ArrowDown to decrement.</p>
      </div>
      <div className='text-center'>
        {saved ? <p>Changes Saved.</p> : <p>Saving to LocalStorage...</p>} 
      </div>
      <div>
        <h2 className=" text-2xl font-semibold my-5"> Count History</h2>
        <hr />
        {history.map((curr, index) => {
          return (
            <div
              className="font-bold text-xl border-b border-dashed border-gray-400"
              key={index}
            >
              {curr}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdvancedCounter;
