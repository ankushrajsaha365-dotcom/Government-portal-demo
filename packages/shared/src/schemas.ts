import { z } from 'zod';
import {
  CITIZEN_CATEGORIES,
  COLOR_MODES,
  DEPARTMENT_LEVELS,
  GRIEVANCE_PRIORITIES,
  GRIEVANCE_STATUSES,
  SCHEME_STATUSES,
  TEXT_SIZES,
  USER_ROLES,
  VIEW_MODES,
} from './constants';

export const UserRoleSchema = z.enum(USER_ROLES);
export const CitizenCategorySchema = z.enum(CITIZEN_CATEGORIES);
export const DepartmentLevelSchema = z.enum(DEPARTMENT_LEVELS);
export const SchemeStatusSchema = z.enum(SCHEME_STATUSES);
export const GrievanceStatusSchema = z.enum(GRIEVANCE_STATUSES);
export const GrievancePrioritySchema = z.enum(GRIEVANCE_PRIORITIES);

export const AccessibilityPreferencesSchema = z.object({
  view: z.enum(VIEW_MODES),
  textSize: z.enum(TEXT_SIZES),
  colors: z.enum(COLOR_MODES),
  captions: z.boolean(),
});

export const PhoneNumberSchema = z
  .string()
  .trim()
  .regex(/^(\+91)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number');

export const RequestOtpSchema = z.object({
  phone: PhoneNumberSchema,
});

export const VerifyOtpSchema = z.object({
  phone: PhoneNumberSchema,
  otp: z.string().trim().regex(/^\d{6}$/, 'OTP must be a 6-digit code'),
  category: CitizenCategorySchema.optional(),
});

export const CreateGrievanceSchema = z.object({
  departmentId: z.string().min(1, 'Department is required'),
  subject: z.string().trim().min(5, 'Subject must be at least 5 characters').max(150),
  description: z.string().trim().min(15, 'Description must be at least 15 characters').max(2000),
  priority: GrievancePrioritySchema.default('medium'),
});

export const HealthCheckResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.string(),
  timestamp: z.string(),
  modules: z.array(z.string()),
});

export type RequestOtpDto = z.infer<typeof RequestOtpSchema>;
export type VerifyOtpDto = z.infer<typeof VerifyOtpSchema>;
export type CreateGrievanceDto = z.infer<typeof CreateGrievanceSchema>;
export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>;
