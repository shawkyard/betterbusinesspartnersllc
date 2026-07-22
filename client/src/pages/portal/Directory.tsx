/**
 * Portal Directory — the BBP team. Shows the 6 team members and last sign-in.
 */
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

function DirectoryInner() {
  const { data, isLoading } = trpc.portal.directory.useQuery();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          Team Directory
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Better Business Partners LLC — everyone has full portal access.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {(data ?? []).map((m) => (
          <Card key={m.id}>
            <CardContent className="flex items-center gap-4 p-5">
              <Avatar className="h-12 w-12 border">
                <AvatarFallback className="bg-orange-500/20 font-semibold text-orange-300">
                  {(m.name?.charAt(0) || "?").toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{m.name}</div>
                <div className="text-xs text-muted-foreground">
                  @{m.username}
                </div>
                <div className="mt-1 text-xs text-muted-foreground/70">
                  {m.lastSignedIn
                    ? `Last signed in ${new Date(m.lastSignedIn).toLocaleDateString()}`
                    : "Has not signed in yet"}
                </div>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
              >
                Full access
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function PortalDirectory() {
  return (
    <PortalLayout>
      <DirectoryInner />
    </PortalLayout>
  );
}
