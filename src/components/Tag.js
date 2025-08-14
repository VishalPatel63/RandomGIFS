
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Spinner from './Spinner';
import useGif from '../useGif';
const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const Tag = () => {

  // allready present in useGif
  // const [gif,setGif] = useState('');
  // const [loading ,setLoading] = useState('false');
  
  const [tag,setTag] = useState('');
   
// async function fetchData(){

//   setLoading(true);
//   const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
//   // const output = await axios.get(url);
//   // console.log(output);
//   const {data} = await axios.get(url);
//   const imageSource = data.data.images.downsized_large.url;
//    setGif(imageSource); 

//    setLoading(false);
// }
// useEffect(()=>{
//   fetchData();
// },[])

// ___________________________________________________________
const {gif,loading,fetchData} = useGif(tag);
// _______________________________________________________________________
  //  function clickHandler(){
  //   // random mem fetchData de raha  use call kr denge
  //     fetchData();
  //  }


   function changeHandler(event){
      setTag(event.target.value);
   }




  return (
    <div className='w-1/2  bg-blue-500
     rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px]'>

        <h1 className='text-2xl mt-[15px] underline uppercase font-bold'> Random {tag} Gif</h1>

        {
          loading ?(<Spinner></Spinner>):( <img src={gif} width="450"  />)
        }
     
     <input
       className='w-10/12 text-lg py-2 rounded-lg mb-[3px] text-center  outline-none hover:border border-blue-900 shadow-md shadow-gray-600'
  
       onChange={changeHandler}
       value={tag}
     />

        {/* <button onClick={clickHandler}
        className='w-10/12 bg-green-100 text-lg py-2 rounded-lg mb-[20px] '
        >
            Generate
        </button> */}
        <button onClick={()=>fetchData(tag)}
        className='w-10/12 bg-green-100 text-lg py-2 rounded-lg mb-[20px] hover:border border-green-950  hover:bg-green-50 shadow-md shadow-gray-600 '
        >
            Generate
        </button>

    </div>
  )
}


export default Tag