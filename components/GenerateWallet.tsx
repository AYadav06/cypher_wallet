"use client"

import React, { useState } from 'react'
import { Button } from './ui/button';


export default function GenerateWallet() {
    const [pathTypes,setPathTypes]=useState<string []>([]);
  return (
    <div className='mt-10 px-20'>
        {pathTypes.length == 0 && (
            <div>
        <h1 className='text-4xl font-bold'> Cypher Supports multiple blockchains</h1>
    <h2 className='mt-3 ml-2 text-xl dark:text-neutral-400'>Choose a blockchain to get started.</h2>
    <div className=''>
    <Button 
    onClick={()=>{setPathTypes(["501"]);}}
    className='m-5 ' size={"lg"}>Solana</Button>
    <Button 
    onClick={()=>{
        setPathTypes(["60"]);
    }}
    size={"lg"}>Ethereum</Button>
    </div>
    </div>
)}

{pathTypes.length !==0 && (
<div>
<h1 className='text-4xl font-bold'>Secret Recovery Phrase </h1>
    <h2 className='mt-3 text-xl dark:text-neutral-300'>Save this phrase  in secure place </h2>
    <Button className='mt-5' size={"lg"} >Generate Wallet</Button>
</div>
)}
</div> 
)}



// generate Pneumonics 
