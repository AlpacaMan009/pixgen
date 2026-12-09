import { Button, Card, Chip, Separator } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const PhotoCard = ({ photo }) => {
  return (
    <Card className="border rounded-xl">
      <div className="relative w-full aspect-square">
        <Image
          className="object-cover rounded-xl"
          src={photo.imageUrl}
          fill
          sizes="(max-width: 768px) 100 vw, (max-width:1200px) 50vw, 30vm"
          alt={photo.title}
        ></Image>

        <Chip size="sm" className="absolute right-2 top-2">
          {photo.category}
        </Chip>
      </div>

      <div>
        <h2 className="font-medium">{photo.title}</h2>
      </div>

      <div className="flex gap-2">
        <div className="flex items-center">
          <p>{photo.likes}</p>
        </div>

        <Separator orientation="vertical"></Separator>
        <div className="flex items-center">
          <p>{photo.downloads}</p>
        </div>
      </div>

      <Link href={`/all-photos/${photo.id}`}>
        <Button variant="outline" className={"w-full"}>
          View
        </Button>
      </Link>
    </Card>
  );
};

export default PhotoCard;
