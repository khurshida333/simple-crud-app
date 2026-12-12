"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SquarePen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const UpdateUserDialog = ({ user }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData(e.currentTarget);
    const updatedUser = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`http://localhost:5000/users/${user._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      if (res.ok) {
        setOpen(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        type="button"
        aria-label={`Edit ${user.name || "user"}`}
        className="text-muted-foreground hover:bg-accent hover:text-foreground inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors"
      >
        <SquarePen className="h-4 w-4" />
      </DialogTrigger>

      <DialogContent className="bg-white text-zinc-950 border-zinc-200 shadow-xl sm:max-w-sm">
        <form onSubmit={handleUpdate}>
          <DialogHeader>
            <DialogTitle className="text-zinc-950">Edit user</DialogTitle>
            <DialogDescription className="text-zinc-500">
              Make changes to the user here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="my-4">
            <Field>
              <Label htmlFor={`name-${user._id}`} className="text-zinc-900">
                Name
              </Label>
              <Input
                id={`name-${user._id}`}
                name="name"
                defaultValue={user.name || ""}
                className="bg-white text-zinc-950"
                required
              />
            </Field>
            <Field>
              <Label htmlFor={`email-${user._id}`} className="text-zinc-900">
                Email
              </Label>
              <Input
                id={`email-${user._id}`}
                type="email"
                name="email"
                defaultValue={user.email || ""}
                className="bg-white text-zinc-950"
                required
              />
            </Field>
          </FieldGroup>

          <DialogFooter className="gap-2">
            <DialogClose
              render={
                <Button type="button" variant="outline" className="bg-white">
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              disabled={saving}
              className="bg-zinc-900 text-white hover:bg-zinc-800"
            >
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateUserDialog;