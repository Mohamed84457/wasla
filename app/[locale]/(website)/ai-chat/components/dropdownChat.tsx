"use client";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";

import {
  MoreHorizontal,
  Trash,
  Edit,
} from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface IDropdownChat {
  handleOpenConfirmDialog: () => void;
  handleOpenConfirmEditDialog: () => void;
}

export function DropdownMenuChat({
  handleOpenConfirmDialog,
  handleOpenConfirmEditDialog,
}: IDropdownChat) {
  // user
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  return (
    <DropdownMenu >
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full  cursor-pointer  "
          >
            <Avatar className={"flex justify-center items-center"}>
              <MoreHorizontal />
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className={"z-[9999]"}>
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => handleOpenConfirmEditDialog()}>
            <Edit />
            Edit
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => handleOpenConfirmDialog()}
          className="text-error-color"
        >
          <Trash className="text-error-color" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
