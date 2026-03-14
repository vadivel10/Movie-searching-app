import { useState } from "react"
import axios from "axios"

function Result ({result,openDetail}){
    
    


    return(
        <div className="card text-center flex flex-col   border-pink-400 border-10 p-3 cursor-pointer" onClick={() =>openDetail(result.imdbID)}>
            <img src={result.Poster} alt="" className="mx-auto h-100 w-75" />
            <div className="bg-black text-yellow-500 p-2 md: lg:w-75">
                <h3 className="text-l font-bold">Movie : {result.Title}</h3>
            <h4 className="font-bold">Year :  {result.Year}</h4>
            </div>
        </div>

    )



}
export default Result