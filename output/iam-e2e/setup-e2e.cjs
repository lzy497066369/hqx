const { randomBytes } = require('node:crypto');
const baseUrl = 'http://127.0.0.1:3111';
const suffix = `e2e_${Date.now()}_${randomBytes(3).toString('hex')}`;
const username = `${suffix}_user`;
const clientId = `${suffix}_client`;
const password = 'E2ePassw0rd!';
const redirectUri = 'http://127.0.0.1:35998/auth/callback';

async function request(path, token, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'content-type': 'application/json',
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });
  const text = await response.text();
  const body = text ? JSON.parse(text) : null;
  if (!response.ok) throw new Error(`${options.method ?? 'GET'} ${path}: ${response.status} ${JSON.stringify(body)}`);
  return body;
}

(async () => {
  const bootstrap = await request('/auth/login', null, {
    body: JSON.stringify({ username: process.env.IAM_BOOTSTRAP_USERNAME || 'iam_admin', password: process.env.IAM_BOOTSTRAP_PASSWORD || 'ChangeMe123!' }),
    method: 'POST',
  });
  const token = bootstrap.accessToken;
  const roles = await request('/iam/admin/apps/kjqb_client/roles', token);
  const ownerRole = roles.items.find((role) => role.roleCode === 'enterprise_owner');
  if (!ownerRole) throw new Error('enterprise_owner role is missing');
  const companies = await request('/iam/admin/companies', token);
  const company = companies.items.find((item) => item.sourceCompanyId === '1' && item.sourceSystem === 'hqx_kjqb');
  if (!company) throw new Error('source company #1 is missing');
  const user = await request('/iam/admin/users', token, {
    body: JSON.stringify({ username, password, realName: 'E2E Client User' }),
    method: 'POST',
  });
  await request(`/iam/admin/users/${user.id}/apps/kjqb_client`, token, {
    body: JSON.stringify({ homePath: '/dashboard/workspace', status: 1 }),
    method: 'PUT',
  });
  await request(`/iam/admin/users/${user.id}/apps/kjqb_client/roles`, token, {
    body: JSON.stringify({ roleIds: [ownerRole.id] }),
    method: 'PUT',
  });
  await request(`/iam/admin/companies/${company.id}/members`, token, {
    body: JSON.stringify({ appCode: 'kjqb_client', dataScope: 'assigned', isDefault: true, isPrimary: true, memberType: 'owner', userId: user.id }),
    method: 'PUT',
  });
  await request('/iam/admin/users/' + user.id, token, {
    body: JSON.stringify({ username, realName: 'E2E Client User', password, sourceSystem: 'hqx_kjqb', sourceUserId: '5', status: 1 }),
    method: 'PUT',
  });
  await request('/iam/admin/apps/kjqb_client/clients', token, {
    body: JSON.stringify({ clientId, clientType: 'public', grantTypes: ['authorization_code', 'refresh_token'], redirectUris: [redirectUri] }),
    method: 'POST',
  });
  console.log(JSON.stringify({ clientId, companyId: company.id, redirectUri, suffix, userId: user.id, username }, null, 2));
})().catch((error) => { console.error(error.stack || error.message); process.exitCode = 1; });