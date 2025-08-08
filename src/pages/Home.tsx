import GifGrid from "@/components/ui/GifGrid"
import SearchBar from "@/components/ui/SearchBar"
import React from "react"



const Home = () => {

  const[query,setQuery]=React.useState("");
  return (
    <div className="w-full max-w-4xl mx-auto text-center space-y-6 p-5">
      <h1 className="text-3xl font-bold">Gif Generator</h1>
      <SearchBar query={query} setQuery={setQuery}/>
      <GifGrid  query={query}/>
    </div>
  )
}

export default Home