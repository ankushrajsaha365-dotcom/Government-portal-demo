import { CitizenCategory, DepartmentLevel } from '@gov-portal/shared';

export interface MockScheme {
  id: string;
  title: string;
  description: string;
  category: CitizenCategory;
  department: string;
  level: DepartmentLevel;
  benefits: string[];
  eligibility: string;
  documentsRequired: string[];
  deadline: string;
  status: 'active';
}

export const MOCK_SCHEMES: MockScheme[] = [
  {
    id: 'sch-post-matric-scholarship',
    title: 'National Post-Matric Scholarship Scheme',
    description:
      'Financial assistance for students from economically weaker backgrounds pursuing Class 11 through postgraduate degrees.',
    category: 'student',
    department: 'Ministry of Education',
    level: 'central',
    benefits: ['Full tuition fee reimbursement', 'Monthly maintenance allowance', 'Book & equipment grant'],
    eligibility: 'Enrolled students with family income below ₹2.5 lakh/year and 50%+ prior marks',
    documentsRequired: ['Student ID / Bonafide Certificate', 'Income Certificate', 'Previous Marksheet'],
    deadline: 'November 30, 2026',
    status: 'active',
  },
  {
    id: 'sch-education-loan-interest',
    title: 'Central Sector Education Loan Interest Subsidy',
    description:
      'Interest subsidy during the study moratorium period for technical and professional higher education loans.',
    category: 'student',
    department: 'Department of Higher Education',
    level: 'central',
    benefits: ['100% interest subsidy during course moratorium', 'No collateral up to ₹7.5 lakh'],
    eligibility: 'Indian students admitted to accredited technical/professional programs',
    documentsRequired: ['Admission Letter', 'Bank Loan Sanction', 'Income Certificate'],
    deadline: 'Rolling',
    status: 'active',
  },
  {
    id: 'sch-pm-kisan-support',
    title: 'Kisan Income & Input Support Scheme',
    description:
      'Direct income support and subsidized seed/fertilizer inputs for small and marginal landholding farmers.',
    category: 'farmer',
    department: 'Ministry of Agriculture & Farmers Welfare',
    level: 'central',
    benefits: ['₹6,000 annual direct benefit transfer in 3 installments', 'Subsidized certified seeds'],
    eligibility: 'Small & marginal farmers with cultivable land records',
    documentsRequired: ['Land Ownership Record', 'Bank Passbook', 'Identity Verification'],
    deadline: 'Ongoing',
    status: 'active',
  },
  {
    id: 'sch-crop-insurance',
    title: 'Pradhan Mantri Crop Insurance Coverage',
    description:
      'Comprehensive risk coverage against crop failure due to drought, flood, pests, or unseasonal rainfall.',
    category: 'farmer',
    department: 'State Agriculture Department',
    level: 'state',
    benefits: ['Low 1.5%–2% farmer premium', 'Localized calamity & post-harvest loss cover'],
    eligibility: 'Loanee and non-loanee farmers cultivating notified crops',
    documentsRequired: ['Land / Tenant Agreement', 'Sowing Certificate', 'Bank Account Details'],
    deadline: 'July 31, 2026',
    status: 'active',
  },
  {
    id: 'sch-senior-pension',
    title: 'National Old Age Pension Assistance',
    description:
      'Monthly pension support for senior citizens aged 60+ belonging to below-poverty-line households.',
    category: 'senior',
    department: 'Ministry of Social Justice & Empowerment',
    level: 'central',
    benefits: ['Guaranteed monthly pension credit', 'Priority doorstep KYC renewal'],
    eligibility: 'Citizens aged 60 years or above meeting income criteria',
    documentsRequired: ['Age Proof', 'BPL / Income Certificate', 'Bank Account Details'],
    deadline: 'Ongoing',
    status: 'active',
  },
  {
    id: 'sch-senior-healthcare',
    title: 'Senior Citizen Comprehensive Health Cover',
    description:
      'Cashless secondary and tertiary hospitalization coverage and preventive geriatric check-ups for seniors.',
    category: 'senior',
    department: 'National Health Authority',
    level: 'central',
    benefits: ['₹5 lakh annual cashless hospital cover', 'Free annual wellness screening'],
    eligibility: 'Senior citizens aged 70+ regardless of income tier',
    documentsRequired: ['Age Proof', 'Residence Proof'],
    deadline: 'Ongoing',
    status: 'active',
  },
  {
    id: 'sch-employee-medical',
    title: 'Government Employee Cashless Medical Scheme',
    description:
      'Reimbursement and empanelled cashless OPD/IPD medical care for serving and retired government staff.',
    category: 'employee',
    department: 'Department of Personnel & Training',
    level: 'central',
    benefits: ['Cashless inpatient care at empanelled hospitals', 'Family dependent coverage'],
    eligibility: 'Serving and retired government employees with active service ID',
    documentsRequired: ['Employee Service Card', 'Dependent Declaration'],
    deadline: 'Ongoing',
    status: 'active',
  },
  {
    id: 'sch-employee-housing',
    title: 'Concessional Housing Advance for Public Staff',
    description:
      'Low-interest house building and renovation advance for permanent central and state government employees.',
    category: 'employee',
    department: 'Ministry of Housing & Urban Affairs',
    level: 'state',
    benefits: ['Concessional simple interest rate', 'Flexible 20-year recovery schedule'],
    eligibility: 'Confirmed government employees with 5+ years of continuous service',
    documentsRequired: ['Service Verification Certificate', 'Last 3 Payslips', 'Property Allotment'],
    deadline: 'March 31, 2027',
    status: 'active',
  },
];

export interface SchemeFilterOptions {
  query?: string;
  category?: CitizenCategory | 'all';
  level?: DepartmentLevel | 'all';
}

export function filterSchemes(
  schemes: readonly MockScheme[],
  { query = '', category = 'all', level = 'all' }: SchemeFilterOptions,
): MockScheme[] {
  const normalizedQuery = query.trim().toLowerCase();

  return schemes.filter((scheme) => {
    if (category !== 'all' && scheme.category !== category) {
      return false;
    }
    if (level !== 'all' && scheme.level !== level) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      scheme.title,
      scheme.description,
      scheme.department,
      scheme.eligibility,
      scheme.category,
      ...scheme.benefits,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}
