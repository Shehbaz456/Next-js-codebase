'use client'
import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
function Page() {
  const router = useRouter()
  return (
    <>
    <div className='flex justify-center align-middle bg-blue-400 p-6 gap-3'>
      <ul className='flex gap-6'>
        <Link href="/"><li>Home</li></Link>
        <Link href="/about"><li>About</li></Link>
        <Link href="/contact"><li>Contact</li></Link>

      </ul>
        <button
          className='bg-green-400 border-2 p-2'
          onClick={() => router.push('/about')}
        >
          Go to about
        </button>
    </div>
      <Image src={"/vercel.svg"} alt="versal Img" width={100} height={100} />
      <Image src={"https://mastdp.com/images/simple-girl-pic/2024/07/girl-pic-simple-02.webp"} alt="versal Img" width={50} height={50} />
      <div>
        <p>
          The find() method in JavaScript is an Array instance method that returns the first element in an array that satisfies a provided testing function. If no element passes the test, it returns undefined. 
Syntax
javascript
array.find(callbackFn, thisArg)
callbackFn (Required): A function executed on each value in the array. It should return a truthy value to indicate a match has been found.
currentValue (Required): The current element being processed in the array.
index (Optional): The index of the current element.
array (Optional): The original array find() was called upon.
thisArg (Optional): A value to use as this when executing the callbackFn. 
Key Characteristics
Returns the value: It returns the value of the element, not its index.
Stops iterating: As soon as it finds the first element that satisfies the condition, it stops searching and returns that element.
Does not mutate: It does not change the original array.
Returns undefined: If no elements satisfy the condition, the method returns undefined. 
Examples
Finding the first positive number
        </p>
      </div>
    </>
  )
}
export default Page
