
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icons } from "../icons";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

export function EditLinkDialog({ invitationId }: { invitationId: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Icons.edit className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Link Undangan</DialogTitle>
          <DialogDescription>
            Ubah link untuk undangan pernikahan Anda.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <Alert>
                <AlertTitle>Informasi</AlertTitle>
                <AlertDescription>
                    Untuk link website hanya bisa menerima huruf kecil, angka, dan karakter "-".
                </AlertDescription>
            </Alert>
            <div className="space-y-2">
                <Label htmlFor="link">Link Website Undangan</Label>
                <div className="flex items-center">
                    <Input id="link" defaultValue={invitationId} className="rounded-r-none" />
                    <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-input bg-accent text-sm text-muted-foreground">
                        .inveet.id
                    </span>
                </div>
            </div>
        </div>
        <DialogFooter>
          <Button type="submit">
            <Icons.chevronRight className="mr-2 h-4 w-4 -rotate-90"/>
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
