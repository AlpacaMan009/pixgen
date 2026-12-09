import React from "react";
import PhotoCard from "../comps/PhotoCard";

const AllPhotosPage = async () => {
  const res = await fetch("https://pixgen-virid.vercel.app/data.json");
  const photos = await res.json();
  return <div>
    <h1 className="text-2xl font-bold m-4">All photos</h1>

    <div className="grid grid-cols-4 gap-5">
      {photos.map(photo => <PhotoCard key={photo.id} photo = {photo}></PhotoCard>)}
    </div>
  </div>;
};

export default AllPhotosPage;
