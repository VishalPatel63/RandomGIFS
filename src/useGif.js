


// create custom hook create



import axios from 'axios';
import  { useEffect, useState } from 'react'
const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;



const useGif= () => {
    const [gif,setGif] = useState('');
    
    const [loading ,setLoading] = useState('false');
    
    
    async function fetchData(tag){
    const randomMemeUrl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
    const tagMemeUrl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;

  setLoading(true);
  // const output = await axios.get(url);
  // console.log(output);
  const {data} = await axios.get(tag ? tagMemeUrl: randomMemeUrl);
  const imageSource = data.data.images.downsized_large.url;
   setGif(imageSource); 

   setLoading(false);
}
useEffect(()=>{
  fetchData();
},[])


  return {gif,loading,fetchData};
   }

export default useGif
