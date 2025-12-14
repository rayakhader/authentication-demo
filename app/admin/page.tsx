import { clerkClient } from "@clerk/nextjs/server";
import React from "react";
import { setRole } from "./actions";

async function AdminPage() {
  const client = await clerkClient();

  const users = (await client.users.getUserList()).data;
  return (
    <div>
      {users.map((user) => (
        <div className="flex items-center justify-between gap-2 p-4 border-b" key={user.id}>
          <div className="flex items-center gap-2">
            <span className="font-bold">
              {user.firstName} {user.lastName}
            </span>
            <span className="text-blue-500 font-bold">{user.publicMetadata.role as string}</span>
          </div>
          <div className="flex items-center gap-2">
            <form action={setRole} className="inline">
              <input type="hidden"  value={user.id} name="id" />
              <input type="hidden"  value="admin" name="role" />
              <button type="submit" className="px-4 py-2 border rounded bg-blue-500 text-white">Make Admin</button>
            </form>
            <form action={setRole} className="inline">
              <input type="hidden"  value={user.id} name="id" />
              <input type="hidden"  value="modirator" name="role" />
              <button type="submit" className="px-4 py-2 border rounded bg-orange-500 text-white">
                Make Modirator
              </button>
            </form>
            <form action={setRole} className="inline">
              <input type="hidden"  value={user.id} name="id" />
              <button type="submit" className="px-4 py-2 border rounded bg-red-500 text-white">Remove Role</button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminPage;
