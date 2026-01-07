import React from 'react'

async function page({params}) {
    // const params = await params;
    const para = await params;
    console.log("params", para );
    
  return (
    <div>
      {/* dynamic Route {params} */}
    
    </div>
  )
}

export default page
