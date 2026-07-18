import React from "react";
import { useState, useEffect } from "react";
import genreids from "../utility/genre";
function Watchlist({ watchlist, setWatchlist, handleRemovefromWatchlist }) {
  const [search, setSearch] = useState("");
  const [genrelist, setGenrelist] = useState(["All Genres"]);
  const [currentgenre, setCurrentgenre] = useState("All Genres");

  let handleSearch = (e) => {
    setSearch(e.target.value);
  };

  let handleFilter = (genre) => {
    setCurrentgenre(genre);
  };
  let sortInc = () => {
    let sortedInc = watchlist.sort((movieA, movieB) => {
      return movieA.vote_average - movieB.vote_average;
    });

    setWatchlist([...sortedInc]);
  };

  let sortDec = () => {
    let sortedDec = watchlist.sort((movieA, movieB) => {
      return movieB.vote_average - movieA.vote_average;
    });

    setWatchlist([...sortedDec]);
  };

  let sortIncP = () => {
    let sortedInc = watchlist.sort((movieA, movieB) => {
      return movieA.popularity - movieB.popularity;
    });

    setWatchlist([...sortedInc]);
  };

  let sortDecP = () => {
    let sortedDec = watchlist.sort((movieA, movieB) => {
      return movieB.popularity - movieA.popularity;
    });

    setWatchlist([...sortedDec]);
  };

  useEffect(() => {
    let temp = watchlist.map((movieObj) => {
      return genreids[movieObj.genre_ids[0]];
    });

    temp = new Set(temp)

    setGenrelist(["All Genres", ...temp]);
    console.log(temp);
  }, [watchlist]);

  return (
    <>
      <div className="flex justify-center flex-wrap m-4">
        {genrelist.map((genre) => {
          return (
            <div
              onClick={() => handleFilter(genre)}
              className={
                currentgenre == genre
                  ? "bg-blue-400 rounded-xl flex justify-center h-[3rem] w-[9rem] items-center text-center text-white text-xl m-3"
                  : "bg-white rounded-xl flex justify-center h-[3rem] w-[9rem] items-center text-center text-black text-xl m-3"
              }
            >
              {genre}
            </div>
          );
        })}
      </div>

      <div className="flex justify-center my-4 ">
        <input
          onChange={handleSearch}
          value={search}
          type="text"
          placeholder="Search Movies..."
          className="border-lg w-[300px] text-black p-3 m-3 rounded-xs h-[2rem] shadow-lg bg-white opacity-90"
        />
      </div>

      <div className="border shadow-lg overflow-hidden rounded-xs mx-20 m-10 p-1">
        <table className="w-full text-grey-200 text-center">
          <thead className="">
            <tr className="border  shadow-lg ">
              <th className="p-1 m-2 ">Name</th>
              <th className="justify-center">
                <div onClick={sortDec} className="p-1 m-2">
                  <i class="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-1 m-2">Ratings</div>
                <div onClick={sortInc} className="p-1 m-2">
                  <i class="fa-solid fa-arrow-down"></i>
                </div>
              </th>

              <th className="justify-center">
                <div onClick={sortDecP} className="p-1 m-2">
                  <i class="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-1 m-2">Popularity</div>
                <div onClick={sortIncP} className="p-1 m-2">
                  <i class="fa-solid fa-arrow-down"></i>
                </div>
              </th>

              <th className="p-1 m-2">Genre</th>
            </tr>
          </thead>

          <tbody>
            {watchlist.filter((movieObj)=>{
              if(currentgenre =='All Genres'){
                return true
              }
              else{
                return genreids[movieObj.genre_ids[0]]==currentgenre
              }
            })
              .filter((movieObj) => {
                return movieObj.original_title
                  .toLowerCase()
                  .includes(search.toLowerCase());
              })
              .map((movieObj) => {
                return (
                  <tr className="border bg-white text-black shadow-lg opacity-90">
                    <td className="p-3">
                      <div className="flex items-center space-x-4">
                        <img
                          className="h-[8rem] w-[6rem] border shadow-md rounded"
                          src={`https://media.themoviedb.org/t/p/w600_and_h900_bestv2/${movieObj.poster_path}`}
                          alt=""
                        />
                        <div className="text-left text-lg font-semibold text-gray-800 w-[12rem]">
                          {movieObj.original_title}
                        </div>
                      </div>
                    </td>

                    <td>{movieObj.vote_average}</td>
                    <td>{movieObj.popularity}</td>
                    <td>{genreids[movieObj.genre_ids[0]]}</td>
                    <td onClick = {()=>handleRemovefromWatchlist(movieObj)}className="text-red-700 text-bold">Delete</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Watchlist;
