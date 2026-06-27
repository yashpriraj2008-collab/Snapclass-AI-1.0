"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScanFace, CheckCircle2, Camera, Upload, ArrowLeft, ArrowRight,
  Sun, Eye, User, AlertCircle, Loader2, RefreshCw, ImageIcon,
  ChevronDown, Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, DashCard } from "../shared/DashParts";
import { useAppStore } from "@/lib/store";
import { studentSubjects } from "@/lib/mock-data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;
type Tab = "mark" | "enroll";
type PhotoMethod = "camera" | "upload";

export function FaceIDAttendance() {
  const [tab, setTab] = useState<Tab>("mark");
  const setDashboardPage = useAppStore((s) => s.setDashboardPage);

  return (
    <div className="space-y-6">
      <PageHeader
        title="FaceID Attendance"
        subtitle="Verify your identity with a clear photo, then securely record attendance for the selected subject."
        action={
          <Button variant="outline" size="sm" onClick={() => setDashboardPage("overview")}>
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Button>
        }
      />

      {/* Tab switcher */}
      <div className="flex gap-1 border-b border-border">
        <button
          onClick={() => setTab("mark")}
          className={cn(
            "px-4 py-2.5 text-sm font-medium transition-all",
            tab === "mark"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Mark Attendance
        </button>
        <button
          onClick={() => setTab("enroll")}
          className={cn(
            "px-4 py-2.5 text-sm font-medium transition-all",
            tab === "enroll"
              ? "border-b-2 border-primary text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Enroll FaceID
        </button>
      </div>

      {tab === "mark" ? <MarkAttendanceFlow /> : <EnrollFaceIDFlow />}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// MARK ATTENDANCE — 4-step wizard
// ═════════════════════════════════════════════════════════════
function MarkAttendanceFlow() {
  const [step, setStep] = useState<Step>(1);
  const [faceIDReady, setFaceIDReady] = useState(true); // mock: already enrolled
  const [selectedSubject, setSelectedSubject] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().slice(0, 10).replace(/-/g, "/")
  );
  const [photoMethod, setPhotoMethod] = useState<PhotoMethod>("camera");
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const setDashboardPage = useAppStore((s) => s.setDashboardPage);

  // ── Step 1: Check FaceID status ──
  // Auto-advance check
  useEffect(() => {
    if (step === 1 && faceIDReady) {
      // Auto-show ready state, user clicks "Continue"
    }
  }, [step, faceIDReady]);

  const handleVerifyAndMark = async () => {
    setVerifying(true);
    try {
      // In production, POST photo to /api/attendance/face-verify
      // Server matches face embedding, marks attendance
      await new Promise((r) => setTimeout(r, 1500));
      setVerified(true);
      toast.success("Attendance marked successfully! ✓");
    } catch {
      toast.error("Face verification failed. Please try again.");
    } finally {
      setVerifying(false);
    }
  };

  const reset = () => {
    setStep(1);
    setCapturedPhoto(null);
    setVerified(false);
    setSelectedSubject("");
  };

  if (verified) {
    return <SuccessScreen onReset={reset} onDashboard={() => setDashboardPage("overview")} />;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-2 py-2">
        {[1, 2, 3, 4].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-all",
                s < step && "bg-emerald-500 text-white",
                s === step && "bg-brand-gradient text-white shadow-glow",
                s > step && "bg-muted text-muted-foreground"
              )}
            >
              {s < step ? <CheckCircle2 className="h-4 w-4" /> : s}
            </div>
            {i < 3 && (
              <div
                className={cn(
                  "h-0.5 w-12 transition-all",
                  s < step ? "bg-emerald-500" : "bg-border"
                )}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ── Step 1: FaceID Status ── */}
        {step === 1 && (
          <StepCard key="step1" number={1} title="FaceID status" desc="Confirm that your face profile is ready.">
            <div
              className={cn(
                "flex items-center gap-3 rounded-xl border p-4",
                faceIDReady ? "border-emerald-500/30 bg-emerald-500/5" : "border-amber-500/30 bg-amber-500/5"
              )}
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full",
                  faceIDReady ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"
                )}
              >
                {faceIDReady ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
              </div>
              <div className="flex-1">
                <div className={cn("text-sm font-semibold", faceIDReady ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400")}>
                  {faceIDReady ? "FaceID enrolled" : "FaceID not enrolled"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {faceIDReady ? "Your identity profile is ready for verification." : "Please enroll your FaceID first."}
                </div>
              </div>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                  faceIDReady ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                )}
              >
                {faceIDReady ? "Ready" : "Pending"}
              </span>
            </div>
            <div className="mt-4 flex justify-end">
              <Button variant="gradient" disabled={!faceIDReady} onClick={() => setStep(2)}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </StepCard>
        )}

        {/* ── Step 2: Select Subject ── */}
        {step === 2 && (
          <StepCard key="step2" number={2} title="Select subject" desc="Choose the class where attendance should be recorded.">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Select Subject</label>
              <div className="relative">
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="h-11 w-full appearance-none rounded-lg border border-border bg-card px-3 pr-10 text-sm font-medium focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Select a subject...</option>
                  {studentSubjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.teacher} — Next: {s.nextClass}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </div>
            <div className="mt-4 flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <Button variant="gradient" disabled={!selectedSubject} onClick={() => setStep(3)}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </StepCard>
        )}

        {/* ── Step 3: Capture Photo ── */}
        {step === 3 && (
          <StepCard key="step3" number={3} title="Capture and verify" desc="Use a live camera photo or upload a recent image.">
            {/* Photo guidelines */}
            <div className="mb-4 flex flex-wrap gap-2">
              {[
                { icon: <Sun className="h-3 w-3" />, label: "Good lighting" },
                { icon: <Eye className="h-3 w-3" />, label: "No mask or dark glasses" },
                { icon: <User className="h-3 w-3" />, label: "One face only" },
              ].map((g) => (
                <span key={g.label} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                  {g.icon}
                  {g.label}
                </span>
              ))}
            </div>

            {/* Date + method */}
            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground">Attendance date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="h-11 w-full rounded-lg border border-border bg-card pl-10 pr-3 text-sm font-medium focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground">Photo method</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPhotoMethod("camera")}
                    className={cn(
                      "flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-all",
                      photoMethod === "camera" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Camera className="h-4 w-4" /> Camera
                  </button>
                  <button
                    onClick={() => setPhotoMethod("upload")}
                    className={cn(
                      "flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-all",
                      photoMethod === "upload" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Upload className="h-4 w-4" /> Upload
                  </button>
                </div>
              </div>
            </div>

            {/* Camera or Upload */}
            <CameraCapture
              method={photoMethod}
              onCapture={(photo) => {
                setCapturedPhoto(photo);
                setStep(4);
              }}
            />

            <div className="mt-4 flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            </div>
          </StepCard>
        )}

        {/* ── Step 4: Verify & Mark ── */}
        {step === 4 && (
          <StepCard key="step4" number={4} title="Verify and mark" desc="The button becomes available after a photo is captured.">
            {capturedPhoto && (
              <div className="mb-4 overflow-hidden rounded-xl border border-border">
                <img src={capturedPhoto} alt="Captured" className="w-full" />
              </div>
            )}
            <div className="space-y-2 rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
              <div className="flex justify-between"><span>Subject:</span><span className="font-medium text-foreground">{studentSubjects.find(s => s.id === selectedSubject)?.name ?? "—"}</span></div>
              <div className="flex justify-between"><span>Date:</span><span className="font-medium text-foreground">{attendanceDate}</span></div>
              <div className="flex justify-between"><span>Method:</span><span className="font-medium text-foreground capitalize">{photoMethod}</span></div>
            </div>
            <div className="mt-4 space-y-2">
              <Button variant="gradient" size="lg" className="w-full" disabled={verifying} onClick={handleVerifyAndMark}>
                {verifying ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Verifying...</>
                ) : (
                  <><ScanFace className="h-4 w-4" /> Verify &amp; Mark</>
                )}
              </Button>
              <Button variant="outline" className="w-full" onClick={() => { setStep(3); setCapturedPhoto(null); }}>
                <RefreshCw className="h-4 w-4" /> Retake Photo
              </Button>
              <Button variant="ghost" className="w-full" onClick={() => setDashboardPage("overview")}>
                Back to Dashboard
              </Button>
            </div>
          </StepCard>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// CAMERA CAPTURE — real getUserMedia + upload fallback
// ═════════════════════════════════════════════════════════════
function CameraCapture({
  method,
  onCapture,
}: {
  method: PhotoMethod;
  onCapture: (photo: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Start camera
  const startCamera = useCallback(async () => {
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setCameraReady(true);
        };
      }
    } catch {
      setError("Camera access denied. Please allow camera access or use upload instead.");
    }
  }, []);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
      setCameraReady(false);
    }
  }, [stream]);

  // Auto-start/stop based on method
  useEffect(() => {
    if (method === "camera") {
      queueMicrotask(() => startCamera());
    } else {
      queueMicrotask(() => stopCamera());
    }
    return () => stopCamera();
  }, [method]);

  // Take photo from camera
  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    stopCamera();
    onCapture(dataUrl);
  };

  // Handle file upload
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onCapture(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // ── Upload mode ──
  if (method === "upload") {
    return (
      <div
        onClick={() => fileInputRef.current?.click()}
        className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 transition-colors hover:border-primary hover:bg-primary/5"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ImageIcon className="h-7 w-7" />
        </div>
        <p className="mt-3 text-sm font-medium">Click to upload a photo</p>
        <p className="mt-1 text-xs text-muted-foreground">JPG, PNG up to 5MB</p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={handleUpload}
          className="hidden"
        />
      </div>
    );
  }

  // ── Camera mode ──
  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-xl border border-border bg-black" style={{ aspectRatio: "4/3" }}>
        {error ? (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <AlertCircle className="h-8 w-8 text-rose-500" />
            <p className="mt-2 text-sm text-white/80">{error}</p>
            <Button size="sm" variant="outline" className="mt-3" onClick={startCamera}>
              <RefreshCw className="h-3.5 w-3.5" /> Retry
            </Button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              playsInline
              muted
              className="h-full w-full object-cover"
            />
            {/* Face guide overlay */}
            {cameraReady && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-48 w-36 rounded-full border-2 border-white/30" />
              </div>
            )}
            {/* Status bar */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-black/60 px-3 py-2">
              <span className="text-[10px] font-medium text-white/70">
                {cameraReady ? "Camera ready" : "Starting camera..."}
              </span>
              {cameraReady && (
                <Button size="sm" variant="gradient" onClick={takePhoto}>
                  <Camera className="h-3.5 w-3.5" /> Take Photo
                </Button>
              )}
            </div>
          </>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
      {!error && !cameraReady && (
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Requesting camera access...
        </div>
      )}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// ENROLL FACEID — enrollment flow
// ═════════════════════════════════════════════════════════════
function EnrollFaceIDFlow() {
  const [step, setStep] = useState<"intro" | "capture" | "done">("intro");
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [enrolling, setEnrolling] = useState(false);
  const setDashboardPage = useAppStore((s) => s.setDashboardPage);

  const handleEnroll = async () => {
    setEnrolling(true);
    await new Promise((r) => setTimeout(r, 1500));
    setEnrolling(false);
    setStep("done");
    toast.success("FaceID enrolled successfully! ✓");
  };

  if (step === "done") {
    return (
      <SuccessScreen
        title="FaceID Enrolled!"
        subtitle="Your face profile is now ready for attendance verification."
        onReset={() => { setStep("intro"); setCapturedPhoto(null); }}
        onDashboard={() => setDashboardPage("overview")}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {step === "intro" && (
        <StepCard number={1} title="Enroll your FaceID" desc="Take a clear photo to create your face profile.">
          {/* Guidelines */}
          <div className="mb-4 flex flex-wrap gap-2">
            {[
              { icon: <Sun className="h-3 w-3" />, label: "Good lighting" },
              { icon: <Eye className="h-3 w-3" />, label: "No mask or dark glasses" },
              { icon: <User className="h-3 w-3" />, label: "One face only" },
            ].map((g) => (
              <span key={g.label} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                {g.icon}
                {g.label}
              </span>
            ))}
          </div>
          <CameraCapture method="camera" onCapture={(photo) => { setCapturedPhoto(photo); setStep("capture"); }} />
        </StepCard>
      )}

      {step === "capture" && capturedPhoto && (
        <StepCard number={2} title="Confirm your photo" desc="Make sure your face is clearly visible.">
          <div className="mb-4 overflow-hidden rounded-xl border border-border">
            <img src={capturedPhoto} alt="Enrollment" className="w-full" />
          </div>
          <div className="space-y-2">
            <Button variant="gradient" size="lg" className="w-full" disabled={enrolling} onClick={handleEnroll}>
              {enrolling ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Enrolling...</>
              ) : (
                <><ScanFace className="h-4 w-4" /> Enroll FaceID</>
              )}
            </Button>
            <Button variant="outline" className="w-full" onClick={() => { setStep("intro"); setCapturedPhoto(null); }}>
              <RefreshCw className="h-4 w-4" /> Retake Photo
            </Button>
          </div>
        </StepCard>
      )}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// SUCCESS SCREEN
// ═════════════════════════════════════════════════════════════
function SuccessScreen({
  title = "Attendance Marked!",
  subtitle = "Your attendance has been recorded successfully.",
  onReset,
  onDashboard,
}: {
  title?: string;
  subtitle?: string;
  onReset: () => void;
  onDashboard: () => void;
}) {
  return (
    <div className="mx-auto max-w-md py-12">
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-glow"
      >
        <CheckCircle2 className="h-10 w-10" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-center text-2xl font-semibold"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-2 text-center text-sm text-muted-foreground"
      >
        {subtitle}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 space-y-2"
      >
        <Button variant="gradient" className="w-full" onClick={onReset}>
          <RefreshCw className="h-4 w-4" /> Mark Another
        </Button>
        <Button variant="outline" className="w-full" onClick={onDashboard}>
          Back to Dashboard
        </Button>
      </motion.div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// STEP CARD — wrapper for each wizard step
// ═════════════════════════════════════════════════════════════
function StepCard({
  number,
  title,
  desc,
  children,
}: {
  number: number;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-card p-6 shadow-soft"
    >
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white">
          {number}
        </div>
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}
