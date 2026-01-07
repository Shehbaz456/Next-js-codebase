'use client'

import { useState } from "react";

export default  function Home() {
  let [name,setName] = useState("");
  setName="shehbaz";
  return (
   <>
    home page {name}
   </>
  );
}


// server
// export default async function Home() {
//   await new Promise((resolve)=>setTimeout(resolve,2000))
//   return (
//    <>
//     home page
//    </>
//   );
// }
