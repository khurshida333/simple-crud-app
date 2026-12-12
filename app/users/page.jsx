
import { Suspense } from "react";
import Link from "next/link";
import { Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import UserCard from "../../components/UserCard";

function UsersLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="bg-muted h-7 w-32 animate-pulse rounded" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="bg-muted h-44 animate-pulse rounded-xl border"
          />
        ))}
      </div>
    </div>
  );
}

async function UsersList() {
  const res = await fetch("http://localhost:5000/users", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  const users = await res.json();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
          <p className="text-muted-foreground text-sm">
            Manage and inspect registered accounts from your API.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-muted flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium">
            <Users className="text-muted-foreground h-4 w-4" />
            <span>{users.length} total</span>
          </div>

          <Link href="/users/new-user">
            <Button>
              <Plus className="h-4 w-4" />
              Add User
            </Button>
          </Link>
        </div>
      </div>

      {users.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <p className="font-medium">No users found</p>
          <p className="text-muted-foreground mt-1 text-sm">
            Click &ldquo;+ Add User&rdquo; to create your first user.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <UserCard key={user._id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}

const UsersPage = () => {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <Suspense fallback={<UsersLoadingSkeleton />}>
        <UsersList />
      </Suspense>
    </main>
  );
};

export default UsersPage;
