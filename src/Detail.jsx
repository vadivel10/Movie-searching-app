function Detail({selected,close}){

    return(
        <div className="flex flex-col items-center justify-center mt-5">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 items-center p-5">
                <img src={selected.Poster} alt="" className="md:w-90"/>
                <div className="flex flex-col gap-5 justify-center">
                    <h2 className="text-xl md:text-3xl text-yellow-400">TITLE :  {selected.Title}</h2>
                    <p className="text-xl md:text-3xl text-yellow-400">YEAR  :  {selected.Year}</p>
                    <p className="text-xl md:text-3xl text-yellow-400">RATING :  {selected.imdbRating}</p>
                    <p className="text-xl md:text-3xl text-yellow-400">PLOT :  {selected.Plot}</p>
                    <button onClick={close} className="bg-red-500 w-40 h-10 cursor-pointer rounded-xl text-white">Close</button>
                </div>

            </div>
            

        </div>

    )
}
export default Detail