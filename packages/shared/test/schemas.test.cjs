const test = require('node:test');
const assert = require('node:assert/strict');
const {
  CATEGORY_METADATA,
  DEFAULT_ACCESSIBILITY_PREFERENCES,
  AccessibilityPreferencesSchema,
  CreateGrievanceSchema,
  RequestOtpSchema,
  VerifyOtpSchema,
} = require('../dist/index.js');

test('CATEGORY_METADATA covers all four citizen categories', () => {
  const ids = CATEGORY_METADATA.map((c) => c.id);
  assert.deepEqual(ids, ['student', 'farmer', 'senior', 'employee']);
});

test('DEFAULT_ACCESSIBILITY_PREFERENCES validates against schema', () => {
  const parsed = AccessibilityPreferencesSchema.parse(DEFAULT_ACCESSIBILITY_PREFERENCES);
  assert.deepEqual(parsed, {
    view: 'standard',
    textSize: 'normal',
    colors: 'standard',
    captions: false,
  });
});

test('RequestOtpSchema accepts valid 10-digit Indian mobile numbers and rejects invalid ones', () => {
  assert.equal(RequestOtpSchema.safeParse({ phone: '9876543210' }).success, true);
  assert.equal(RequestOtpSchema.safeParse({ phone: '+919876543210' }).success, true);
  assert.equal(RequestOtpSchema.safeParse({ phone: '12345' }).success, false);
});

test('VerifyOtpSchema requires a 6-digit OTP', () => {
  assert.equal(VerifyOtpSchema.safeParse({ phone: '9876543210', otp: '123456' }).success, true);
  assert.equal(VerifyOtpSchema.safeParse({ phone: '9876543210', otp: '1234' }).success, false);
});

test('CreateGrievanceSchema validates required fields', () => {
  const result = CreateGrievanceSchema.safeParse({
    departmentId: 'dept-agri',
    subject: 'Subsidy disbursement delay',
    description: 'My approved crop subsidy has been pending for over 30 days.',
  });
  assert.equal(result.success, true);
  assert.equal(result.data.priority, 'medium');
});
