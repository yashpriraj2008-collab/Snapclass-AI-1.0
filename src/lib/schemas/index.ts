import { z } from "zod";

// ─────────────────────────────────────────────────────────────
// Auth schemas
// ─────────────────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Min 8 characters").regex(/[a-zA-Z]/, "Needs a letter").regex(/[0-9]/, "Needs a number"),
  role: z.enum(["founder", "admin", "teacher", "student", "parent"]),
  terms: z.boolean().refine((v) => v, "You must accept the terms"),
});
export type SignupInput = z.infer<typeof signupSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email"),
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits").regex(/^\d+$/, "OTP must be digits"),
  newPassword: z.string().min(8, "Min 8 characters"),
});
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

// ─────────────────────────────────────────────────────────────
// Entity schemas
// ─────────────────────────────────────────────────────────────
export const instituteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  city: z.string().optional(),
  state: z.string().optional(),
  admin_email: z.string().email("Valid email required"),
  plan: z.enum(["starter", "growth", "scale", "enterprise"]).default("starter"),
});
export type InstituteInput = z.infer<typeof instituteSchema>;

export const teacherSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  institute_id: z.string().uuid(),
  subjects: z.array(z.string()).default([]),
  classes: z.array(z.string()).default([]),
});
export type TeacherInput = z.infer<typeof teacherSchema>;

export const studentSchema = z.object({
  name: z.string().min(2, "Name is required"),
  roll_no: z.string().min(1, "Roll no is required"),
  email: z.string().email().optional().or(z.literal("")),
  institute_id: z.string().uuid(),
  class_id: z.string().uuid().optional(),
});
export type StudentInput = z.infer<typeof studentSchema>;

export const classSchema = z.object({
  name: z.string().min(1, "Name is required"),
  grade: z.string().optional(),
  institute_id: z.string().uuid(),
});
export type ClassInput = z.infer<typeof classSchema>;

export const subjectSchema = z.object({
  name: z.string().min(1, "Name is required"),
  institute_id: z.string().uuid(),
  teacher_id: z.string().uuid().optional(),
  color: z.string().default("oklch(0.55 0.22 277)"),
});
export type SubjectInput = z.infer<typeof subjectSchema>;

export const homeworkSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().optional(),
  class_id: z.string().uuid(),
  subject_id: z.string().uuid().optional(),
  institute_id: z.string().uuid(),
  due_at: z.string().optional(),
});
export type HomeworkInput = z.infer<typeof homeworkSchema>;

export const leaveRequestSchema = z.object({
  student_id: z.string().uuid(),
  institute_id: z.string().uuid(),
  leave_type: z.enum(["medical", "family", "personal", "other"]),
  from_date: z.string(),
  to_date: z.string(),
  reason: z.string().min(5, "Reason is required"),
});
export type LeaveRequestInput = z.infer<typeof leaveRequestSchema>;

export const holidaySchema = z.object({
  name: z.string().min(2, "Name is required"),
  holiday_date: z.string(),
  type: z.enum(["national", "religious", "festival", "institute"]),
  institute_id: z.string().uuid(),
});
export type HolidayInput = z.infer<typeof holidaySchema>;

export const attendanceSchema = z.object({
  session_id: z.string().uuid(),
  records: z.array(
    z.object({
      student_id: z.string().uuid(),
      status: z.enum(["present", "absent", "late"]),
      method: z.enum(["manual", "ai", "qr", "self"]).default("manual"),
    })
  ),
});
export type AttendanceInput = z.infer<typeof attendanceSchema>;
