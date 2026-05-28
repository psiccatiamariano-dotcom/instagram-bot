"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SCHEDULED_POSTS, type ScheduledPost } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Camera, CheckCircle2, Clock, Plus, Send, Sparkles, XCircle } from "lucide-react";
import { useState } from "react";

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.12a8.16 8.16 0 004.77 1.52V7.2a4.85 4.85 0 01-1-.51z" />
    </svg>
  );
}

const STATUS_STYLE = {
  queued: { label: "Queued", variant: "secondary" as const, icon: Clock },
  posted: { label: "Posted", variant: "success" as const, icon: CheckCircle2 },
  failed: { label: "Failed", variant: "danger" as const, icon: XCircle },
};

export default function SchedulerPage() {
  const [posts, setPosts] = useState<ScheduledPost[]>(SCHEDULED_POSTS);
  const handleSchedule = (draft: Partial<ScheduledPost>) => {
    const newPost: ScheduledPost = {
      id: `sp${Date.now()}`,
      hook: draft.hook ?? "New hook",
      angle: draft.angle ?? "",
      cta: draft.cta ?? "Follow for more",
      caption: draft.caption ?? `${draft.hook}\n\n#AIContent #Creator`,
      platform: draft.platform ?? ["instagram"],
      scheduledAt: draft.scheduledAt ?? new Date(Date.now() + 86400_000).toISOString(),
      status: "queued",
    };
    setPosts((p) => [newPost, ...p]);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Scheduler</h1>
          <p className="text-sm text-foreground/40 mt-0.5">
            One-click multi-platform scheduling with AI captions
          </p>
        </div>
        <NewPostDialog onSchedule={handleSchedule} />
      </div>

      {/* Queue */}
      <div className="space-y-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ post }: { post: ScheduledPost }) {
  const status = STATUS_STYLE[post.status];
  const StatusIcon = status.icon;
  const scheduledDate = new Date(post.scheduledAt);

  return (
    <Card>
      <CardContent className="pt-4 pb-4">
        <div className="flex items-start gap-4">
          {/* Status icon */}
          <StatusIcon
            className={cn(
              "h-5 w-5 mt-0.5 shrink-0",
              post.status === "posted" && "text-emerald-400",
              post.status === "queued" && "text-foreground/30",
              post.status === "failed" && "text-red-400"
            )}
          />

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-1.5">
            <p className="font-medium leading-snug">{post.hook}</p>
            <p className="text-sm text-foreground/50 leading-relaxed line-clamp-2">{post.caption}</p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {post.platform.map((p) => (
                <Badge key={p} variant="secondary" className="flex items-center gap-1">
                  {p === "instagram" ? (
                    <Camera className="h-3 w-3" />
                  ) : (
                    <TikTokIcon />
                  )}
                  {p === "instagram" ? "Instagram" : "TikTok"}
                </Badge>
              ))}
              <Badge variant={status.variant}>{status.label}</Badge>
              <span className="text-xs text-foreground/30">
                {scheduledDate.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}{" "}
                ·{" "}
                {scheduledDate.toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>

          {post.status === "queued" && (
            <Button size="sm" variant="default" className="shrink-0">
              <Send className="h-3.5 w-3.5" />
              Post now
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function NewPostDialog({ onSchedule }: { onSchedule: (d: Partial<ScheduledPost>) => void }) {
  const [open, setOpen] = useState(false);
  const [hook, setHook] = useState("");
  const [angle, setAngle] = useState("");
  const [cta, setCta] = useState("Follow for more");
  const [platforms, setPlatforms] = useState<("instagram" | "tiktok")[]>(["instagram"]);
  const [generatingCaption, setGeneratingCaption] = useState(false);
  const [caption, setCaption] = useState("");

  const togglePlatform = (p: "instagram" | "tiktok") => {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const generateCaption = () => {
    setGeneratingCaption(true);
    setTimeout(() => {
      setCaption(
        `${hook}\n\n${angle ? angle + "\n\n" : ""}${cta} 👇\n\n#AIContent #CreatorEconomy #ContentStrategy`
      );
      setGeneratingCaption(false);
    }, 800);
  };

  const handleSubmit = () => {
    onSchedule({ hook, angle, cta, caption, platform: platforms });
    setOpen(false);
    setHook("");
    setAngle("");
    setCaption("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4" />
          Schedule reel
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Schedule a reel</DialogTitle>
          <DialogDescription>Fill in your hook and angle — Claude generates the caption.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground/50 uppercase tracking-wide">Hook</label>
            <Input
              placeholder="Your opening hook…"
              value={hook}
              onChange={(e) => setHook(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground/50 uppercase tracking-wide">Angle / key insight</label>
            <Input
              placeholder="What's the main angle?"
              value={angle}
              onChange={(e) => setAngle(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground/50 uppercase tracking-wide">CTA</label>
            <Input
              placeholder="Call to action"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
            />
          </div>

          {/* Platform toggle */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground/50 uppercase tracking-wide">Platforms</label>
            <div className="flex gap-2">
              {(["instagram", "tiktok"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => togglePlatform(p)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                    platforms.includes(p)
                      ? "border-terra-500 bg-terra-500/10 text-terra-400"
                      : "border-surface-border text-foreground/50 hover:text-foreground"
                  )}
                >
                  {p === "instagram" ? <Camera className="h-4 w-4" /> : <TikTokIcon />}
                  {p === "instagram" ? "Instagram" : "TikTok"}
                </button>
              ))}
            </div>
          </div>

          {/* Caption */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-foreground/50 uppercase tracking-wide">Caption</label>
              <Button size="sm" variant="ghost" onClick={generateCaption} disabled={!hook || generatingCaption}>
                <Sparkles className="h-3.5 w-3.5 text-terra-500" />
                {generatingCaption ? "Generating…" : "Auto-generate"}
              </Button>
            </div>
            <textarea
              rows={4}
              className="w-full rounded-lg border border-surface-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-terra-500 resize-none"
              placeholder="Caption will appear here after generation…"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              className="flex-1"
              onClick={handleSubmit}
              disabled={!hook || !caption || platforms.length === 0}
            >
              <Clock className="h-4 w-4" />
              Add to queue
            </Button>
            <Button variant="default" onClick={handleSubmit} disabled={!hook || !caption || platforms.length === 0}>
              <Send className="h-4 w-4" />
              Post now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
