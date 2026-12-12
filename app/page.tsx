import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";




export default function Page() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Project ready!</h1>
          <p>You may now add components and start building.</p>
          <p>We&apos;ve already added the button component for you.</p>
          <Link href="/users">
          <Button className="mt-2 bg-black text-white px-4 py-2 rounded-md">
            Button
          </Button>
          </Link>
          
        </div>
       
      </div>
    </div>
  );
}
