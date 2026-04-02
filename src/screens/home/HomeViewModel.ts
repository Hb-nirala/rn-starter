import {useState, useEffect} from 'react';
import {createGreeting, Greeting} from './HomeModel';

export default function useHomeViewModel() {
  const [username] = useState('Presidentirro');
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    setGreeting(createGreeting(username));
  }, [username]);

  const increment = () => setCounter(c => c + 1);
  const decrement = () => setCounter(c => Math.max(0, c - 1));

  return {
    greeting,
    counter,
    increment,
    decrement,
  };
}
