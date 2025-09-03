import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../services/api';

const Pomodoro = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState('Focus'); // Focus or Break

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(interval);
            // Session completed
            if (sessionType === 'Focus') {
              // Save the session
              API.post('/pomodoro', { focusTime: 25 })
                .then(() => {
                  toast.success('Focus session completed! Time for a break.');
                })
                .catch(err => {
                  console.error('Error saving session:', err);
                });
              
              // Switch to break
              setMinutes(5);
              setSessionType('Break');
            } else {
              // Break completed, switch to focus
              setMinutes(25);
              setSessionType('Focus');
            }
            setIsActive(false);
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, sessionType]);

  const startTimer = () => {
    setIsActive(true);
  };

  const stopTimer = () => {
    setIsActive(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(25);
    setSeconds(0);
    setSessionType('Focus');
  };

  return (
    <div className="pomodoro">
      <h2>Pomodoro Timer</h2>
      <div className="timer">
        <h3>{sessionType} Time</h3>
        <div className="time">
          {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
        </div>
      </div>
      <div className="controls">
        <button onClick={startTimer} disabled={isActive}>
          Start
        </button>
        <button onClick={stopTimer} disabled={!isActive}>
          Stop
        </button>
        <button onClick={resetTimer}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default Pomodoro;