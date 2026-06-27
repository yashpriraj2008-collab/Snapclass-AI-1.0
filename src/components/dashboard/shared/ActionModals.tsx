"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// ═════════════════════════════════════════════════════════════
// REUSABLE MODAL
// ═════════════════════════════════════════════════════════════
export function ActionModal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-lift"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{title}</h2>
              <button onClick={onClose} className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ═════════════════════════════════════════════════════════════
// FORM FIELD COMPONENT
// ═════════════════════════════════════════════════════════════
export function FormField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}{required && " *"}</Label>
      <Input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// GENERIC CREATE MODAL — handles all "Add" / "New" / "Invite" actions
// ═════════════════════════════════════════════════════════════
export function CreateModal({
  open,
  onClose,
  title,
  fields,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  fields: { key: string; label: string; type?: string; placeholder?: string; required?: boolean }[];
  onSubmit: (data: Record<string, string>) => void;
}) {
  const [data, setData] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(data);
    setData({});
    onClose();
  };

  return (
    <ActionModal open={open} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((f) => (
          <FormField
            key={f.key}
            label={f.label}
            type={f.type}
            placeholder={f.placeholder}
            value={data[f.key] || ""}
            onChange={(v) => setData((d) => ({ ...d, [f.key]: v }))}
            required={f.required}
          />
        ))}
        <div className="flex gap-2 pt-2">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="gradient" className="flex-1">Create</Button>
        </div>
      </form>
    </ActionModal>
  );
}

// ═════════════════════════════════════════════════════════════
// CSV IMPORT MODAL
// ═════════════════════════════════════════════════════════════
export function ImportModal({
  open,
  onClose,
  onImport,
}: {
  open: boolean;
  onClose: () => void;
  onImport: (file: File) => void;
}) {
  return (
    <ActionModal open={open} onClose={onClose} title="Import students (CSV)">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Upload a CSV file with columns: roll_no, name, email, class_id
        </p>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onImport(file);
              onClose();
            }
          }}
          className="block w-full text-sm text-muted-foreground file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
        />
        <Button variant="outline" className="w-full" onClick={onClose}>Cancel</Button>
      </div>
    </ActionModal>
  );
}

// ═════════════════════════════════════════════════════════════
// PAYMENT MODAL — for "Pay now" buttons
// ═════════════════════════════════════════════════════════════
export function PaymentModal({
  open,
  onClose,
  amount,
  description,
}: {
  open: boolean;
  onClose: () => void;
  amount: number;
  description: string;
}) {
  const [processing, setProcessing] = useState(false);

  const handlePay = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setProcessing(false);
    onClose();
    toast.success(`Payment of ₹${amount.toLocaleString("en-IN")} successful!`);
  };

  return (
    <ActionModal open={open} onClose={onClose} title="Complete Payment">
      <div className="space-y-4">
        <div className="rounded-xl border border-border bg-muted/40 p-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{description}</span>
            <span className="font-semibold">₹{amount.toLocaleString("en-IN")}</span>
          </div>
        </div>
        <div className="space-y-2">
          <FormField label="Card number" placeholder="4111 1111 1111 1111" value="" onChange={() => {}} />
          <div className="grid grid-cols-2 gap-2">
            <FormField label="Expiry" placeholder="MM/YY" value="" onChange={() => {}} />
            <FormField label="CVV" placeholder="123" value="" onChange={() => {}} />
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button variant="gradient" className="flex-1" disabled={processing} onClick={handlePay}>
            {processing ? (
              <><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> Processing...</>
            ) : (
              <>Pay ₹{amount.toLocaleString("en-IN")}</>
            )}
          </Button>
        </div>
        <p className="text-center text-xs text-muted-foreground">Powered by Razorpay • Demo mode</p>
      </div>
    </ActionModal>
  );
}

// ═════════════════════════════════════════════════════════════
// EXPORT HELPER — downloads CSV from /api/reports
// ═════════════════════════════════════════════════════════════
export async function downloadReport(type: string, format: string = "csv") {
  try {
    toast.info(`Generating ${type} report (${format.toUpperCase()})...`);
    const res = await fetch(`/api/reports?type=${type}&format=${format}`);
    if (!res.ok) throw new Error("Failed to generate report");

    if (format === "csv") {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${type}-report.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(`${type} report downloaded!`);
    } else {
      toast.success(`${type} report sent!`);
    }
  } catch {
    // Demo mode fallback — generate a simple CSV
    const csv = `Student,Roll No,Class,Attendance %,Status\nAarav Mehta,SC001,12-A,96,Excellent\nDiya Sharma,SC002,12-A,94,Excellent\n`;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}-report.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`${type} report downloaded! (demo mode)`);
  }
}

// ═════════════════════════════════════════════════════════════
// FILE UPLOAD HELPER — for homework submissions
// ═════════════════════════════════════════════════════════════
export function FileUploadModal({
  open,
  onClose,
  title,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  onSubmit: (file: File) => void;
}) {
  return (
    <ActionModal open={open} onClose={onClose} title={title}>
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">Upload your homework file (PDF, DOC, or image)</p>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onSubmit(file);
              onClose();
            }
          }}
          className="block w-full text-sm text-muted-foreground file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
        />
        <Button variant="outline" className="w-full" onClick={onClose}>Cancel</Button>
      </div>
    </ActionModal>
  );
}
