"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import UpdateUserDialog from "@/components/UpdateUserDialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function getInitials(name) {
  if (!name) return "U";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const UserCard = ({ user }) => {
  const router = useRouter();
  const displayName = user.name || "Unnamed User";
  const { _id } = user;

  const handleDeleteUser = async (id) => {
    const res = await fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    });
    const afterDelete = await res.json();
    console.log("after delete", afterDelete);
    if (afterDelete.deletedCount > 0) {
      console.log("User deleted successfully");
      router.refresh();
    }
  };

  return (
    <Card className="relative flex h-full w-full flex-col justify-between transition-shadow hover:shadow-md">
      <div className="absolute top-3 right-3 flex flex-col gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => handleDeleteUser(_id)}
          aria-label={`Remove ${displayName}`}
          className="text-muted-foreground hover:text-destructive h-7 w-7"
        >
          <X className="h-4 w-4" />
        </Button>

        <UpdateUserDialog user={user} />
      </div>

      <CardHeader className="flex flex-row items-center gap-3.5 space-y-0 pr-10">
        <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
          {getInitials(user.name)}
        </div>
        <div className="min-w-0 flex-1">
          <CardTitle className="truncate text-base">{displayName}</CardTitle>
          <CardDescription className="mt-1 flex items-center gap-1.5 truncate text-xs">
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{user.email || "No email provided"}</span>
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-muted-foreground font-mono text-xs">
          ___________________________________
        </p>
      </CardContent>

      <CardFooter className="pt-2">
        <Link href={`/users/${user._id}`} className="w-full">
          <Button variant="outline" className="w-full">
            View Profile
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default UserCard;