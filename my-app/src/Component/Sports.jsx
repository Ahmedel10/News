import { Link } from "react-router-dom";
import axios from 'axios'
import React, { useEffect, useState } from 'react'


export default function Sports() {
const [sports1,setSports1]=useState([])
    async function News() {
        let {data}=await axios.get(`https://newsapi.org/v2/top-headlines?country=us&category=sports&apiKey=28ecc2fc0e774905bc6fd00ba0f65002`)
        console.log(data.articles); 
        setSports1(data.articles);
    }
    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        News()
    },[])
  return <>
  <div className="container">
    <h1 className='my-5 bg text-center text-white'> Sports News</h1><hr/>
    <div className="row">
        {sports1.map((x)=><div className='col-md-3'>
            <Link to="/details" state={x}>
  <img
    src={x.urlToImage}
    className="w-100 border border-2 border-info rounded-3 m-4"
    alt=""
  />
</Link>
            <h1 className='text-center text-info font'>{x.author}</h1>
        </div>)}
    </div>
  </div>
  
  </>
}
