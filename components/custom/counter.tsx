'use client';

import { createContext, useContext, useState } from 'react';
import Button from './button';
import { cn } from '@/lib/utils';

const CounterContext = createContext<{
  count: number;
  increase: () => void;
  decrease: () => void;
}>({
  count: 0,
  increase: () => {},
  decrease: () => {},
});

function useCounter() {
  const context = useContext(CounterContext);
  if (!context) throw new Error('useCounter must be used within a <Counter />');
  return context;
}

export function Count({ className }: { className: string }) {
  const { count } = useCounter();
  return <div className={cn('text-2xl font-bold', className)}>{count}</div>;
}

export function Increase({ icon }: { icon: React.ReactNode }) {
  const { increase } = useCounter();
  return <Button onClick={increase}>{icon}</Button>;
}

export function Decrease({ icon }: { icon: React.ReactNode }) {
  const { decrease } = useCounter();
  return <Button onClick={decrease}>{icon}</Button>;
}

export function Label({ title }: { title: string }) {
  return <span className="text-2xl font-bold">{title}</span>;
}

export function Counter({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const increase = () => setCount(count => count + 1);
  const decrease = () => setCount(count => count - 1);

  return (
    <CounterContext.Provider value={{ count, increase, decrease }}>
      <div>{children}</div>
    </CounterContext.Provider>
  );
}
