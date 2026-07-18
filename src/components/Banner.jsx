import React from 'react'
import { useEffect } from "react";
import {useState} from "react"
import axios from "axios";

function Banner() {

    const [banners, setBanners] = useState([]);
      const [currentIndex, setCurrentIndex] = useState(0);
     useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=ff3a23f0416f7f675794cf5549ad3d18&language=en-US&page=1`
      )
      .then(function (res) {
        setBanners(res.data.results);
      });
  }, []);



   useEffect(() => {
    if (banners.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners]);

  // Show nothing if banners not yet loaded
  if (banners.length === 0) {
    return <div className="text-white text-center mt-10">Loading...</div>;
  }

    const currentBanner = banners[currentIndex];

  return (
    <>
      <div className='h-[100vh] md:h-[70vh] bg-cover flex items shaadow-lg static'style={{backgroundImage: `url('https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/${currentBanner.backdrop_path
}')`}}>
         <div className='text-white text-xl bg-gray-950 shadow-lg opacity-85 text-center h-[50px] p-2  w-full absolute top-[71.3vh] font-mono'>{currentBanner.title}</div>
    </div>
   
    </>
  
  )
}

export default Banner