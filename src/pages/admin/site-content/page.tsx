import { ImagePlus, Loader2, MonitorPlay, Save, Upload, Video, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { adminApi } from "../../../api/client";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import { useToast } from "../../../context/ToastContext";
import type { SiteVideoBand } from "../../../types/api";

const defaultVideoBand: SiteVideoBand = {
  active: true,
  title: "African Art Network video",
  videoUrl: "",
  posterImage: "",
  embedUrl:
    "https://player.vimeo.com/video/1104958818?autoplay=1&playsinline=1&loop=1&muted=1&title=0&portrait=0&byline=0",
};

export default function AdminSiteContentPage() {
  const { admin, token } = useAdminAuth();
  const { showToast } = useToast();
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const posterInputRef = useRef<HTMLInputElement | null>(null);
  const [form, setForm] = useState<SiteVideoBand>(defaultVideoBand);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);
  const [isUploadingPoster, setIsUploadingPoster] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canManage = admin?.role === "super-admin" || admin?.effectivePermissions?.includes("site:manage");

  useEffect(() => {
    if (!token) return;
    let active = true;

    setIsLoading(true);
    setError(null);
    adminApi
      .getSiteContent(token)
      .then(({ content }) => {
        if (active) setForm(content.videoBand);
      })
      .catch((requestError) => {
        const message = requestError instanceof Error ? requestError.message : "Could not load site content";
        if (active) setError(message);
        showToast(message, "error");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [showToast, token]);

  const uploadVideo = async (file?: File) => {
    if (!token || !file) return;
    if (!file.type.startsWith("video/")) {
      showToast("Please select a video file", "error");
      return;
    }

    setIsUploadingVideo(true);
    try {
      const { url } = await adminApi.uploadVideo(token, file);
      setForm((current) => ({ ...current, videoUrl: url }));
      showToast("Video uploaded", "success");
    } catch (uploadError) {
      showToast(uploadError instanceof Error ? uploadError.message : "Could not upload video", "error");
    } finally {
      setIsUploadingVideo(false);
    }
  };

  const uploadPoster = async (file?: File) => {
    if (!token || !file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please select an image file", "error");
      return;
    }

    setIsUploadingPoster(true);
    try {
      const { url } = await adminApi.uploadImage(token, file);
      setForm((current) => ({ ...current, posterImage: url }));
      showToast("Poster uploaded", "success");
    } catch (uploadError) {
      showToast(uploadError instanceof Error ? uploadError.message : "Could not upload poster", "error");
    } finally {
      setIsUploadingPoster(false);
    }
  };

  const saveContent = async () => {
    if (!token) return;

    setIsSaving(true);
    setError(null);
    try {
      const { content } = await adminApi.updateSiteContent(token, {
        videoBand: {
          ...form,
          title: form.title.trim() || defaultVideoBand.title,
          videoUrl: form.videoUrl.trim(),
          posterImage: form.posterImage.trim(),
          embedUrl: form.embedUrl.trim(),
        },
      });
      setForm(content.videoBand);
      showToast("Site content updated", "success");
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : "Could not save site content";
      setError(message);
      showToast(message, "error");
    } finally {
      setIsSaving(false);
    }
  };

  if (!canManage) {
    return (
      <div className="ego-surface px-6 py-12 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fef2f2] text-[#dc2626]">
          <MonitorPlay size={20} />
        </div>
        <h2 className="text-lg font-bold text-foreground">Site content is restricted</h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
          Only super admins and roles with site content access can update public website media.
        </p>
      </div>
    );
  }

  if (isLoading) return <LoadingState label="Loading site content..." />;

  return (
    <div className="space-y-6">
      {error && (
        <div className="ego-surface border-l-4 border-l-red-500 px-5 py-4 text-sm font-semibold text-red-600">
          {error}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <section className="ego-surface overflow-hidden">
          <PanelHeader
            icon={MonitorPlay}
            title="Homepage video section"
            subtitle="Upload the media used in the large public AAN website video band."
          />

          <div className="space-y-5 p-5">
            <label className="flex items-center gap-3 text-sm font-semibold text-foreground">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(event) => setForm((current) => ({ ...current, active: event.target.checked }))}
                className="h-4 w-4 rounded border-line text-[var(--pp-gold)] focus:ring-[var(--pp-gold)]"
              />
              Show this section on the public site
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-foreground">Video title</span>
              <input
                value={form.title}
                onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                className="ego-input"
                placeholder="African Art Network video"
              />
            </label>

            <div className="rounded-[8px] border border-line bg-surface-muted p-4">
              <input
                ref={videoInputRef}
                type="file"
                accept="video/mp4,video/mpeg,video/quicktime,video/webm,video/x-m4v"
                className="hidden"
                onChange={(event) => {
                  void uploadVideo(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-foreground">Uploaded video</div>
                  <div className="mt-1 max-w-lg truncate text-xs text-muted-foreground">
                    {form.videoUrl || "No uploaded video selected"}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    disabled={isUploadingVideo}
                    className="ego-btn-primary"
                  >
                    {isUploadingVideo ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                    {form.videoUrl ? "Replace" : "Upload"}
                  </button>
                  {form.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setForm((current) => ({ ...current, videoUrl: "" }))}
                      className="ego-btn-secondary"
                    >
                      <X size={16} /> Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-foreground">Uploaded video URL</span>
              <input
                value={form.videoUrl}
                onChange={(event) => setForm((current) => ({ ...current, videoUrl: event.target.value }))}
                className="ego-input"
                placeholder="Upload a video or paste a video file URL"
              />
            </label>

            <div className="rounded-[8px] border border-line bg-surface-muted p-4">
              <input
                ref={posterInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  void uploadPoster(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-foreground">Poster image</div>
                  <div className="mt-1 max-w-lg truncate text-xs text-muted-foreground">
                    {form.posterImage || "Optional fallback image for uploaded video"}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => posterInputRef.current?.click()}
                    disabled={isUploadingPoster}
                    className="ego-btn-secondary"
                  >
                    {isUploadingPoster ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
                    {form.posterImage ? "Replace" : "Upload"}
                  </button>
                  {form.posterImage && (
                    <button
                      type="button"
                      onClick={() => setForm((current) => ({ ...current, posterImage: "" }))}
                      className="ego-btn-secondary"
                    >
                      <X size={16} /> Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-foreground">External embed URL</span>
              <input
                value={form.embedUrl}
                onChange={(event) => setForm((current) => ({ ...current, embedUrl: event.target.value }))}
                className="ego-input"
                placeholder="Fallback Vimeo or external player URL"
              />
            </label>

            <button type="button" onClick={saveContent} disabled={isSaving} className="ego-btn-primary w-full">
              {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              Save site content
            </button>
          </div>
        </section>

        <section className="ego-surface overflow-hidden">
          <PanelHeader
            icon={Video}
            title="Preview"
            subtitle="Uploaded video takes priority over the external embed URL."
          />
          <div className="p-5">
            <div className="relative aspect-video overflow-hidden rounded-[8px] bg-black">
              {form.videoUrl ? (
                <video
                  controls
                  className="h-full w-full object-contain"
                  poster={form.posterImage || undefined}
                  src={form.videoUrl}
                />
              ) : form.embedUrl ? (
                <iframe
                  allow="autoplay; fullscreen; picture-in-picture"
                  className="h-full w-full border-0"
                  src={form.embedUrl}
                  title={form.title || defaultVideoBand.title}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm font-semibold text-white/60">
                  Add a video upload or embed URL
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function PanelHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof MonitorPlay;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-line px-5 py-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-aan-green text-black">
        <Icon size={18} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}
