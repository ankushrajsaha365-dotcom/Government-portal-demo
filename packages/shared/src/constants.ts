export const USER_ROLES = ['citizen', 'dept_officer', 'admin'] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const CITIZEN_CATEGORIES = ['student', 'farmer', 'senior', 'employee'] as const;
export type CitizenCategory = (typeof CITIZEN_CATEGORIES)[number];

export const DEPARTMENT_LEVELS = ['central', 'state', 'district'] as const;
export type DepartmentLevel = (typeof DEPARTMENT_LEVELS)[number];

export const SCHEME_STATUSES = ['draft', 'active', 'closed'] as const;
export type SchemeStatus = (typeof SCHEME_STATUSES)[number];

export const GRIEVANCE_STATUSES = ['open', 'in_progress', 'escalated', 'resolved', 'closed'] as const;
export type GrievanceStatus = (typeof GRIEVANCE_STATUSES)[number];

export const GRIEVANCE_PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;
export type GrievancePriority = (typeof GRIEVANCE_PRIORITIES)[number];

export const VIEW_MODES = ['standard', 'high-contrast'] as const;
export type ViewMode = (typeof VIEW_MODES)[number];

export const TEXT_SIZES = ['normal', 'large'] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export const COLOR_MODES = ['standard', 'color-friendly'] as const;
export type ColorMode = (typeof COLOR_MODES)[number];

export interface AccessibilityPreferences {
  view: ViewMode;
  textSize: TextSize;
  colors: ColorMode;
  captions: boolean;
}

export const DEFAULT_ACCESSIBILITY_PREFERENCES: AccessibilityPreferences = {
  view: 'standard',
  textSize: 'normal',
  colors: 'standard',
  captions: false,
};

export interface CategoryMeta {
  id: CitizenCategory;
  label: string;
  description: string;
  href: string;
  highlights: readonly string[];
}

export const CATEGORY_METADATA: readonly CategoryMeta[] = [
  {
    id: 'student',
    label: 'Students',
    description: 'Scholarships, exam notices, admissions, certificates, and education loans.',
    href: '/dashboard/student',
    highlights: ['Scholarships', 'Exam Notices', 'Admissions', 'Certificates', 'Education Loans'],
  },
  {
    id: 'farmer',
    label: 'Farmers',
    description: 'Subsidies, crop insurance, mandi market prices, weather alerts, and agri loans.',
    href: '/dashboard/farmer',
    highlights: ['Subsidies', 'Crop Insurance', 'Mandi Prices', 'Weather Alerts', 'Loan Schemes'],
  },
  {
    id: 'senior',
    label: 'Senior Citizens',
    description: 'Pensions, healthcare coverage, travel concessions, and dedicated helplines.',
    href: '/dashboard/senior',
    highlights: ['Pensions', 'Healthcare', 'Travel Concessions', 'Helplines'],
  },
  {
    id: 'employee',
    label: 'Government Employees',
    description: 'Payslips, leave management, service records, transfers, and official circulars.',
    href: '/dashboard/employee',
    highlights: ['Payslips', 'Leave Records', 'Service Book', 'Transfers', 'Circulars'],
  },
] as const;
