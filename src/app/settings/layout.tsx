import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Button asChild variant="outline" className="mb-4">
        <Link href="/">
          <Icons.chevronRight className="mr-2 -scale-x-100" />
          Kembali
        </Link>
      </Button>
      {children}
    </div>
  );
}
