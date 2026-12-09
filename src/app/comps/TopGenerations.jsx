import React from "react";
import PhotoCard from "./PhotoCard";
// import data from "../../../public/data.json"

const TopGenerations = async () => {
  const res = await fetch("https://pixgen-virid.vercel.app/data.json");
  const data = await res.json();

  const topPhotos = data.slice(0, 8);

  console.log(topPhotos);

  return (
    <div>
      <h1 className="text-2xl font-bold my-5">Top Generations</h1>

      <div className="grid grid-cols-4 gap-3">
        {topPhotos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo}></PhotoCard>
        ))}
      </div>
    </div>
  );
};

export default TopGenerations;
