"use client"

import React, { useState } from 'react'
import { Button } from './ui/button';
import { generateMnemonic, mnemonicToSeed } from 'bip39';
import { derivePath } from 'ed25519-hd-key';
import nacl from 'tweetnacl';
import { Keypair } from '@solana/web3.js';
import bs58 from "bs58"
import { ethers } from 'ethers';
import { HDNodeWallet } from 'ethers';
import path from 'path';


export default function GenerateWallet() {
    const [pathTypes,setPathTypes]=useState<string[]>([]);
    const [mnemonic,setMnemonic]=useState<string[]>([]);
    const [showmnemonic,setshowMnemonic]=useState<boolean>(false);
    const [wallets,setWallets]=useState<Wallet[]>([]);
    const pathTypeNames: { [key: string]: string } = {
        "501": "Solana",
        "60": "Ethereum",
      };
const pathTypeName=pathTypeNames[0] || "";

interface Wallet{
publickey:string,
privatekey:string,
mnemonic:string,
path:string
}
    
const handleGenerateWallet=async ()=>{

    const mnemonics=generateMnemonic();
    const words=mnemonics.split(" ");
    setMnemonic(words);

    const wallet=await generateWalletFromMnemonic(
        pathTypes[0],
        mnemonics,
        wallets.length
    )

    if(wallet){
        setWallets(prev=>[...prev,wallet]);
    }

}

const generateWalletFromMnemonic= async (pathTypes:string,mnemonic:string,currentIndex:number):Promise< Wallet | null >=>{
    
    try {

        const seedBuffer= await mnemonicToSeed(mnemonic);
        const path=`m/44'/${pathTypes}'/0'/${currentIndex}'`;
        const deriveSeed=derivePath(path,seedBuffer.toString("hex")).key;
    
        let publickeyEncoded:string;
        let privatekeyEncoded:string;

        if(pathTypes == "501"){

           const secret=nacl.sign.keyPair.fromSeed(deriveSeed).secretKey;
           const keypair=Keypair.fromSecretKey(secret);
     
           privatekeyEncoded=bs58.encode(secret);
           publickeyEncoded=keypair.publicKey.toBase58();

           console.log("private key solana",privatekeyEncoded);
           console.log("public key solana",publickeyEncoded);


        }
        else if(pathTypes =="60"){
            const hdNode=HDNodeWallet.fromSeed(seedBuffer);
            const child=hdNode.derivePath(path);

             const privateKey = child.privateKey;
            privatekeyEncoded = privateKey;

            const wallet = new ethers.Wallet(privateKey);
            publickeyEncoded = wallet.address;
    
            console.log("public key ethereum",publickeyEncoded);
            console.log("private key ethereum",privatekeyEncoded);
        }
        else{
            console.log("unexpected path ");
            return null;
        }
        return {
            publickey:publickeyEncoded,
            privatekey:privatekeyEncoded,
            mnemonic,
            path
        };

    } catch (error) {
           console.log("expected error ");
           return null;
        
    }
    }
    
  return (
    <div className='mt-10 px-20'>
        {pathTypes.length == 0 &&  wallets.length == 0 && (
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
    <Button  onClick={()=>handleGenerateWallet()}
    className='mt-5' size={"lg"} >Generate Wallet</Button>
</div>
)}

{mnemonic && (
    <main> 
   <div className='border rounded-lg px-6'
   onClick={()=>setshowMnemonic(!showmnemonic)}> 
    <h1 className='p-10 font-semibold text-3xl'>Your Secret Phrase</h1>

    {showmnemonic && 
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 justify-center w-full items-center mx-auto my-4'>
       {mnemonic.map((word,index)=>(
        <p key={index} 
        className='md:text-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 rounded-lg p-4'
        >
            {word}
       </p>
    ))}
        </div>
    }
    </div>

{/* show wallets */}

<div className='border rounded-lg px-6  p-5 mt-5 '>
{wallets.map((wallet, index) => (
  <div key={index} className="grid justify-between px-8 py-6 gap-6 ">
    <h3 className="font-bold text-2xl md:text-3xl tracking-tighter">
      Wallet {index + 1}
    </h3>
    <div className="flex flex-col gap-8 px-8 py-4 rounded-2xl bg-secondary/50">
      <div className="flex flex-col w-full gap-2">
        <span className="text-lg md:text-xl font-bold tracking-tighter">
          Public Key
        </span>
        <p className="text-primary/80 font-medium cursor-pointer hover:text-primary transition-all duration-300 truncate">
          {wallet.publickey}
        </p>
        <span className="text-lg md:text-xl font-bold tracking-tighter">
          Private Key
        </span>
        <p className="text-primary/80 font-medium cursor-pointer hover:text-primary transition-all duration-300 truncate">
          {wallet.privatekey}
        </p>
      </div>
    </div>
  </div>
))}


</div>

<div>


</div>

    </main>


)}









</div> 
)}
