"use client";
import { useCount } from "@/stores/useCount";

export default function Home() {
  const increase = useCount((state) => state.increase);
  const decrease = useCount((state) => state.decrease);

  const count = useCount((state) => state.count);
  const reset = useCount((state)=> state.reset)
  

  return (
    <div className=" flex items-center justify-center h-screen">
      <div className=" space-y-5">
           <h1>Count: {count}</h1>
          <div className=" flex gap-3">
            <button onClick={increase} className=" border px-10 ">Increase</button>
            <button onClick={decrease} className=" border px-10">Decrease</button>
          </div>

          <button onClick={reset} className=" border px-10 ">Reset</button>
      </div>
     
    </div>
  );
}
