import React from 'react'
import { Button } from './ui/button'

export default function GenerateWallet() {
  return (
    <div className='mt-10 px-20'>
    <h1 className='text-4xl font-bold'> Cypher Supports multiple blockchains</h1>
    <h2 className='mt-3 ml-2 text-xl dark:text-neutral-400'>Choose a blockchain to get started.</h2>
    <div className=''>
    <Button className='m-5 ' size={"lg"}>Solana</Button>
    <Button size={"lg"}>Ethereum</Button>
    </div>
    </div>
  )
}
