import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

async function UserDetailsContent({ params }) {
  const { userId } = await params;

  const res = await fetch(`http://localhost:5000/users/${userId}`, {
    cache: "no-store",
  });
  const user = res.ok ? await res.json() : null;

  if (!user) {
    return (
      <Card className="p-6">
        <p className="text-muted-foreground text-sm">User not found.</p>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{user.name}</CardTitle>
        <CardDescription className="flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5" />
          <span>{user.email}</span>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground font-mono text-xs">
          ID: {user._id}
        </p>
      </CardContent>

      <CardFooter className="gap-2">
        <Link href="/users">
          <Button variant="outline">Back to List</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

const UserDetailsPage = ({ params }) => {
  return (
    <main className="mx-auto max-w-2xl px-6 py-8">
      <div className="mb-6 border-b pb-4">
        <Link href="/users" className="mb-2 inline-block">
          <Button type="button" variant="ghost" size="sm" className="-ml-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Users
          </Button>
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">User Details</h1>
        <p className="text-muted-foreground text-sm">
          View user information from your API.
        </p>
      </div>

      <Suspense
        fallback={
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Loading user...</p>
          </Card>
        }
      >
        <UserDetailsContent params={params} />
      </Suspense>
    </main>
  );
};

export default UserDetailsPage;