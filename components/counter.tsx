"use client";
import { useAuth, useUser } from "@clerk/nextjs";
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
//   const {isLoaded, userId, sessionId, getToken} = useAuth()
  const {isLoaded, isSignedIn, user}= useUser()

if(!isLoaded || !isSignedIn){
    return null 
}
  return (
    <div>
      <>
        <p>{count}</p>
        <button onClick={() => setCount(count + 1)}>increment</button>
      </>
    </div>
  );
}

export default Counter;
