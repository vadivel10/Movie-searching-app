function Search({handleInput,SearchResult}){

    return(
        
        <div className="mt-3 mb-3 ">
            <input type="text" name="movie" className="md:text-2xl bg-white rounded-xl w-[40vw] px-3 p-2" placeholder="Search Movie..."  onChange={handleInput} onKeyDown={SearchResult}  />
            

        </div>
        
    )

}
export default Search