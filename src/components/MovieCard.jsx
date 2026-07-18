import React from "react";


function MovieCard({ key, movieObj, posterPath, name, handleAddtoWatchlist, handleRemovefromWatchlist, watchlist }) 
{
  function doesContain(movieObj)
  {
    for(let i=0; i<watchlist.length; i++)
    {
      if(watchlist[i].id == movieObj.id)
      {
        return true
      }
    }
     return false
  }
  return (
    <>
      <div
        className="h-[42vh] w-45 bg-center bg-cover mb-19  text-xl m-4  rounded-xl hover:scale-110 duration-300 hover:cursor-pointer border"
        style={{
          backgroundImage: `url(https://media.themoviedb.org/t/p/w600_and_h900_bestv2/${posterPath})`,
        }}
      >
        {doesContain(movieObj)? 
        <div className='m-1 flex justify-end'><h1 onClick={()=>(handleRemovefromWatchlist(movieObj))} className='bg-black rounded-xl opacity-100 p-1'>&#10060;</h1></div> :
        <div className='m-1 flex justify-end '> <h1 onClick={()=>(handleAddtoWatchlist(movieObj))} className='bg-black rounded-xl opacity-100 p-1'>&#128513;</h1></div> }
        
        <div className=" text-white  hover:text-gray-600  text-center relative top-[280px] leading-tight shadow-xl text-clip">
          {name}
        </div>
      </div>
    </>
  );
}

export default MovieCard;
