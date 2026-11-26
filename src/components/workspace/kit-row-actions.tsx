"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { deleteKit, updateKitVisibility } from "@/lib/kit-client";

interface KitRowActionsProps {
  slug: string;
  title: string;
  isPublic: boolean;
}

export function KitRowActions({ slug, title, isPublic }: KitRowActionsProps) {
  const router = useRouter();
  const [publicState, setPublicState] = useState(isPublic);
  const [isUpdating, setIsUpdating] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggleVisibility = async () => {
    if (isUpdating) {
      return;
    }
    const previous = publicState;
    setPublicState(!previous);
    setIsUpdating(true);
    try {
      await updateKitVisibility(slug, !previous);
      toast.success(!previous ? "Kit is now public" : "Kit is now private");
    } catch {
      setPublicState(previous);
      toast.error("Could not update visibility. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteKit(slug);
      toast.success("Kit deleted");
      router.refresh();
    } catch {
      toast.error("Could not delete the kit. Please try again.");
      setIsDeleting(false);
    }
  };

  if (confirming) {
    return (
      <div
        role="alertdialog"
        aria-label={`Confirm deleting ${title}`}
        className="flex items-center gap-2"
      >
        <span className="text-xs text-muted-foreground">Delete permanently?</span>
        <Button
          size="xs"
          variant="outline"
          disabled={isDeleting}
          onClick={() => setConfirming(false)}
        >
          Cancel
        </Button>
        <Button
          size="xs"
          variant="outline"
          className="text-destructive"
          disabled={isDeleting}
          onClick={handleDelete}
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        size="xs"
        variant="outline"
        aria-pressed={publicState}
        disabled={isUpdating}
        onClick={handleToggleVisibility}
        title={
          publicState
            ? "Public: listed in the directory. Click to make private."
            : "Private: only you can open it. Click to make public."
        }
      >
        {publicState ? "Public" : "Private"}
      </Button>
      <Button
        size="xs"
        variant="outline"
        aria-label={`Delete ${title}`}
        onClick={() => setConfirming(true)}
      >
        Delete
      </Button>
    </div>
  );
}
