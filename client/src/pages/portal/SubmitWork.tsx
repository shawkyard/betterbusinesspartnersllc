/**
 * Portal Submit Work — submit a deliverable (link + note), optionally tied to
 * an assignment. Submitting against an assignment marks it "Submitted".
 */
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import PortalLayout from "@/components/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExternalLink, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

function SubmitInner() {
  const { data: assignments } = trpc.portal.listAssignments.useQuery({});
  const { data: deliverables, isLoading } =
    trpc.portal.listDeliverables.useQuery({});
  const utils = trpc.useUtils();
  const [assignmentId, setAssignmentId] = useState("none");
  const [url, setUrl] = useState("");
  const [note, setNote] = useState("");

  const submit = trpc.portal.submitDeliverable.useMutation({
    onSuccess: () => {
      toast.success("Work submitted");
      setUrl("");
      setNote("");
      setAssignmentId("none");
      utils.portal.listDeliverables.invalidate();
      utils.portal.listAssignments.invalidate();
      utils.portal.summary.invalidate();
    },
    onError: () => toast.error("Submit failed"),
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Submit Work</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Drop a link to your deliverable and a short note. Tie it to an
          assignment to mark that assignment as submitted.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Upload className="h-4 w-4 text-orange-400" /> New Submission
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label>Assignment (optional)</Label>
            <Select value={assignmentId} onValueChange={setAssignmentId}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="None" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No assignment</SelectItem>
                {(assignments ?? [])
                  .filter((a) => a.status !== "Approved")
                  .map((a) => (
                    <SelectItem key={a.id} value={String(a.id)}>
                      {a.title}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Link to work</Label>
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://… (Google Doc, Figma, live URL, etc.)"
              className="mt-1"
            />
          </div>
          <div>
            <Label>Note</Label>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What did you do? Anything to flag?"
              className="mt-1"
            />
          </div>
          <Button
            disabled={(!url.trim() && !note.trim()) || submit.isPending}
            onClick={() =>
              submit.mutate({
                assignmentId:
                  assignmentId === "none" ? undefined : Number(assignmentId),
                url: url.trim() || undefined,
                note: note.trim() || undefined,
              })
            }
            className="w-full bg-orange-500 hover:bg-orange-600"
          >
            {submit.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Submit Work"
            )}
          </Button>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-3 text-sm font-semibold">Recent Submissions</h2>
        {isLoading && (
          <Loader2 className="h-5 w-5 animate-spin text-orange-400" />
        )}
        <div className="space-y-2">
          {(deliverables ?? []).length === 0 && !isLoading && (
            <p className="text-sm text-muted-foreground">No submissions yet.</p>
          )}
          {(deliverables ?? []).map((d) => (
            <Card key={d.id}>
              <CardContent className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <div className="text-sm font-medium">
                    {d.submitterName || d.submitterUsername || "Team member"}
                  </div>
                  {d.note && (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {d.note}
                    </p>
                  )}
                  <div className="mt-1 text-xs text-muted-foreground/70">
                    {d.createdAt
                      ? new Date(d.createdAt).toLocaleString()
                      : ""}
                  </div>
                </div>
                {d.url && (
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs hover:bg-white/10"
                  >
                    <ExternalLink className="h-3 w-3" /> Open
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PortalSubmitWork() {
  return (
    <PortalLayout>
      <SubmitInner />
    </PortalLayout>
  );
}
