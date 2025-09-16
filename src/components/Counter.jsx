import React, { useState } from 'react';
import styles from './Counter.module.css';

const Counter = () => {
   const [Count , SetCount ] = useState(0 );
  return (
    <div className={styles['counter-container']}>
      <p id="para">You have clicked {Count} times</p>
      <button id="btn" onClick={() => {SetCount(Count+1)  }}> Click me</button>
    </div>
  );
};

export default Counter;
