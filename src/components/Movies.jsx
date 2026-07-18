import React from "react";
import MovieCard from "./MovieCard";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Pagination from "./Pagination";

function Movies({handleAddtoWatchlist, handleRemovefromWatchlist, watchlist}) {
  const [movies, setMovies] = useState([]);
  const [page_no, setPageNo] = useState(1)

  const handlePrev = ()=>{
    if(page_no==1)
    {
      setPageNo(1)
    }
    else
    {
      setPageNo(page_no - 1)
    }
    
  }


  const handleNext = ()=>{
  
    setPageNo(page_no + 1)
  }

  

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=ff3a23f0416f7f675794cf5549ad3d18&language=en-US&page=${page_no}`
      )
      .then(function (res) {
        setMovies(res.data.results);
        console.log(res.data.results);
      });
  }, [page_no]);

  return (
    <>
  
      <div>
        <div className="text-3xl md:text-4xl font-mono font-semibold text-white text-center p-4 mt-2 rounded-xs bg-neutral-900 shadow-lg ring-1 ring-neutral-700">
          Trending Movies
        </div>
      </div>
      <div className=" flex flex-wrap justify-around">
        {movies.map((movieObj) => {
          return <MovieCard key={movieObj.id} movieObj={movieObj} posterPath={movieObj.poster_path} name={movieObj.original_title} handleAddtoWatchlist={handleAddtoWatchlist} handleRemovefromWatchlist={handleRemovefromWatchlist} watchlist={watchlist}/>
        })}
      </div>

      <Pagination page_no={page_no} handlePrev={handlePrev} handleNext={handleNext} />
    </>
  );
}

export default Movies;

// https://api.themoviedb.org/3/movie/popular?api_key=ff3a23f0416f7f675794cf5549ad3d18&language=en-US&page=1
