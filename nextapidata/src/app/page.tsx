// Note : SSR SSG ISR are used only server components by default in Next.js 13+
// Not working in client components "use client"  // CSR 
"use client";

import { useEffect } from "react";

function Page() {
  // SSR - Server Side Rendering - on every request
  // const respons = await fetch('http://localhost:3000/api/user', {cache: 'no-store'});
  
  // SSG - Static Site Generation - at build time
  // const respons = await fetch('http://localhost:3000/api/user', {cache: 'force-cache'});

  // ISR - Incremental Static Regeneration - at build time and revalidated after specific time
  // const respons = await fetch('http://localhost:3000/api/user', {next: {revalidate: 5}});
  // const data = await respons.json();
  // console.log("Response Promise:", data);


  const handleFetch = async () => {
    const responce = await fetch('/api/user');
    const data = await responce.json();
    console.log("Response Promise:", data);   
  }
  useEffect(()=>{
    handleFetch();
  },[])

  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>Fetch user data from the API endpoint.</p>
    </div>
  )
}

export default Page
