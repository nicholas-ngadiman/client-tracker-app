import { useEffect, useState } from "react";

const Stopwatch = () => {
    const [time, setTime] = useState<number>(0);
    const [isRunning, setIsRunning] = useState<boolean>(false);

    useEffect(() => {
        if (!isRunning) return;

        const intervalId = setInterval(() => {
            setTime(time + 1);
        }, 10);

        return () => clearInterval(intervalId);
    }, [isRunning, time]);

    const hours = Math.floor(time/360000);

    const minutes = Math.floor((time % 360000) / 6000);
    
    const seconds = Math.floor((time % 6000) / 100);

    const milliseconds = time % 100;

    const toggle = () => {
        setIsRunning(!isRunning);
    };

    const reset = () => {
        setTime(0);
    };

    return (
        <div>
            <p>
                {hours}:{minutes.toString().padStart(2, "0")}:
                {seconds.toString().padStart(2,"0")}:
                {milliseconds.toString().padStart(2, "0")}
            </p>
            <div>
                <button onClick={toggle}>
                    {isRunning ? "Stop" : "Start"}
                </button>
                <button onClick={reset}>
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Stopwatch;