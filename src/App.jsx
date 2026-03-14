import "./App.css"
import Search from "./Search"
import { useState } from "react"
import axios from "axios"
import Result from "./Result"
import Detail from "./Detail"

function App(){
  const [state,setState]=useState({
    search:"",
    results:[],
    selected:{}

  })
  const handleInput=(event)=>{
    let search=event.target.value;
    setState((prevState)=>{
      return{...prevState,search:search}
    })
  }
  const openDetail=(id)=>{
    axios.get("https://www.omdbapi.com/?i="+id+"&apikey=ee703511")
    .then(({data})=>{
      setState((prevState)=>{return{...prevState,selected:data}})
    }).catch(err =>console.log(err))
  }
  const SearchResult=(event)=>{
    if(event.key === "Enter"){
      axios.get("https://www.omdbapi.com/?i=tt3896198&apikey=ee703511"+ "&s="+state.search)
      .then(res => {
        setState(prevState =>{
          return{...prevState,results: res.data.Search};
        })
      })
      .catch(err => console.log(err))
    }
  }
  const close=()=>{
      setState((prevState)=>{return{...prevState,selected:{}}})

    

  }
  return(
    
    <div className="main bg-gradient-to-r from-black to-purple-800  w-full flex p-5">
      {typeof state.selected.Title != "undefined" ? <Detail selected={state.selected} close={close}/> :
      <header className="flex flex-col gap-5 items-center mx-auto my-60 ">
        <h2 className="text-4xl font-bold text-red-500 tracking-wide">Movie Search</h2>
        <Search handleInput={handleInput} SearchResult={SearchResult}/>

        
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 justify-center p-5">
            {
              state.results.map((result,i)=>(
                
                  <Result result={result} openDetail={openDetail}/>       
              ))
            }

          </div>
      

        

      </header>
}
      
    </div>

    
  )


}
export default App
