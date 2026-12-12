"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, Card } from "@heroui/react";
import React from "react";
import { UpdateUserInfo } from "../comps/UpdateUserInfo";

const ProfilePage = () => {
  const userData = authClient.useSession();
  const user = userData.data?.user;
  return (
    <div>
      <Card className="max-w-96 mx-auto flex flex-col items-center mt-5 border">
        <Avatar className="h-20 w-20">
          <Avatar.Image />
          <Avatar.Fallback>{user?.name[0]}</Avatar.Fallback>
        </Avatar>

        <h2 className="text-xl font-bold">{user?.name}</h2>
        <p className="text-muted">{user?.email}</p>

        <UpdateUserInfo></UpdateUserInfo>
      </Card>
    </div>
  );
};

export default ProfilePage;
