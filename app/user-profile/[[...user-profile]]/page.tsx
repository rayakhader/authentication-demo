import { UserProfile } from "@clerk/nextjs";
import React from "react";

function UserProfilePage() {
  return (
    <div className="flex items-center justify-center py-8">
      <UserProfile path="/user-profile"  />
    </div>
  );
}

export default UserProfilePage;
