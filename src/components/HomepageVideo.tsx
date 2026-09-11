import { useEffect, useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { getAdminStatus } from "@/lib/admin.functions";
import { getHomepageVideo, setHomepageVideo } from "@/lib/site-media.functions";
import showcaseVideo from "@/assets/gc-tool-showcase.mp4.asset.json";
import showcasePoster from "@/assets/gc-tool-showcase-poster.jpg.asset.json";

const ACCEPT = "video/mp4,video/webm";
const MAX_BYTES = 200 * 1024 * 1024;

export function HomepageVideo() {
  const fetchVideo = useServerFn(getHomepageVideo);
  const saveVideo = useServerFn(setHomepageVideo);
  const checkAdmin = useServerFn(getAdminStatus);

  const inputRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchVideo({})
      .then((res) => {
        if (active && res.url) setSrc(res.url);
      })
      .catch(() => undefined);
    // Only ask for admin status when signed in — the server fn requires a bearer token.
    supabase.auth.getSession().then(({ data }) => {
      if (!active || !data.session) return;
      checkAdmin({})
        .then((res) => {
          if (active) setIsAdmin(Boolean(res.isAdmin));
        })
        .catch(() => undefined);
    });

    return () => {
      active = false;
    };
  }, [fetchVideo, checkAdmin]);

  async function handleFile(file: File) {
    setMessage(null);

    if (!["video/mp4", "video/webm"].includes(file.type)) {
      setMessage("Please choose an MP4 or WebM file.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setMessage("That file is larger than the 200MB limit.");
      return;
    }

    // Show it immediately while the upload runs.
    setSrc(URL.createObjectURL(file));
    setUploading(true);

    try {
      const ext = file.type === "video/webm" ? "webm" : "mp4";
      const path = `homepage/video-${Date.now()}.${ext}`;
      const { error } = await supabase.storage
        .from("site-media")
        .upload(path, file, { contentType: file.type, upsert: true });
      if (error) throw new Error(error.message);

      await saveVideo({ data: { path, contentType: file.type } });
      const refreshed = await fetchVideo({});
      if (refreshed.url) setSrc(refreshed.url);
      setMessage("Video published to the homepage.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <section id="showcase" className="border-t border-border bg-secondary/30 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Watch
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            AI tooling in action.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A walkthrough of the AI, privacy, and governance tooling we deploy with in-house teams, founders, enterprises, and investors.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <video
            key={src ?? "default"}
            className="aspect-video h-auto w-full bg-primary"
            src={src ?? showcaseVideo.url}
            poster={src ? undefined : showcasePoster.url}
            controls
            playsInline
            preload="metadata"
          >
            Your browser does not support embedded video.
          </video>
        </div>

        {isAdmin && (
          <div className="mt-6 rounded-xl border border-dashed border-border bg-background p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  Replace the homepage video
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  MP4 or WebM, up to 200MB. It appears here as soon as it uploads.
                </p>
              </div>
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPT}
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void handleFile(file);
                  event.target.value = "";
                }}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                {uploading ? "Uploading…" : "Upload video"}
              </button>
            </div>
            {message && <p className="mt-3 text-sm text-muted-foreground">{message}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
