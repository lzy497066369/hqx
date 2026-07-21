const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const scriptPath = path.join(__dirname, '..', 'scripts', 'import-legacy-data.cjs');

test('defines a dry-run, idempotent import for the first two applications', () => {
  const script = fs.readFileSync(scriptPath, 'utf8');

  assert.match(script, /const apply = process\.argv\.includes\('--apply'\)/);
  assert.match(script, /kjqb_admin/);
  assert.match(script, /kjqb_client/);
  assert.match(script, /ON DUPLICATE KEY UPDATE/);
  assert.match(script, /source_system/);
  assert.match(script, /source_user_id/);
  assert.match(script, /project_teacher/);
  assert.match(script, /resource_type.*menu/);
  assert.match(script, /sys_dept/);
  assert.match(script, /iam_platform_department/);
  assert.match(script, /iam_user_platform_department/);
});
