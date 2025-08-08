import React, { useEffect, useState } from "react";
import { fetchGifs } from "@/lib/giphy";

interface Props {
  query:string
}

const GifGrid: React.FC<Props> = ({ query }) => {
  const [gif, setGif] =React.useState<any[]>([]);
  const [loading, setLoading] =React.useState(true);

  React.useEffect(() => {
    const getGifs = async () => {
      setLoading(true);
      try {
        const res = await fetchGifs(query);
        setGif(res)
      } catch (error) {
        console.log("error fetching data", error);
      } finally {
        setLoading(false);
      }
    }
    getGifs();
   
  }, [query])


  if (loading) return <p>Loading Gifs....</p>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {gif.map((gifs) => (
        <img
          key={gifs.id}
          src={gifs.images.fixed_height.url}
          className="rounded shadow"
        />
      ))}
      
    </div>
  );
};

export default GifGrid;
