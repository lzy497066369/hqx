import crypto from 'node:crypto';

const baseUrl = 'http://127.0.0.1:3000';
const appId = 'crm_xQgTEh0VUHx6';
const keyId = 'key_qcOQbeTQ';
const secret = 'cc6j5LXFoHSSMim5NabvRMbyPZIkAtaofJeWguZGaKM';

// const path = '/integration/v2/crm/contracts';
// const body = JSON.stringify({
//   sourceRequestId: 'test-contract-002',
//   companyName: '万向一二三股份公司',
//   contractNo: 'TEST-001',
//   contractName: '万向一二三股份公司',
// });

// const timestamp = String(Math.floor(Date.now() / 1000));
// const nonce = crypto.randomUUID();
// const bodyHash = crypto.createHash('sha256').update(body, 'utf8').digest('hex');
// const canonical = ['POST', path, timestamp, nonce, bodyHash].join('\n');
// const signature = crypto.createHmac('sha256', secret)
//   .update(canonical, 'utf8')
//   .digest('base64url');

// const response = await fetch(`${baseUrl}${path}`, {
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json',
//     'X-Crm-App-Id': appId,
//     'X-Crm-Key-Id': keyId,
//     'X-Crm-Timestamp': timestamp,
//     'X-Crm-Nonce': nonce,
//     'X-Crm-Body-Sha256': bodyHash,
//     'X-Crm-Signature': signature,
//   },
//   body,
// });

// console.log(response.status, await response.json());

const path = '/integration/v2/crm/execution-orders';
const body = JSON.stringify({
  sourceRequestId: 'test-execution-002',
  orderNo: 'EXEC-TEST-001',
  companyName: '万向一二三股份公司',
  contractNo: 'TEST-001',
  contractReviewStatus: '已审核',
  executionOrderName: '2026年国家高新技术企业申报，15件知识产权',
  isCarriedForward: '否',
  executionDepartment: '测试部',
  accountManagerName: '张三',
  productManagerName: '李四',
});

const timestamp = String(Math.floor(Date.now() / 1000));
const nonce = crypto.randomUUID();
const bodyHash = crypto.createHash('sha256').update(body, 'utf8').digest('hex');
const canonical = ['POST', path, timestamp, nonce, bodyHash].join('\n');
const signature = crypto.createHmac('sha256', secret)
  .update(canonical, 'utf8')
  .digest('base64url');

const response = await fetch(`${baseUrl}${path}`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Crm-App-Id': appId,
    'X-Crm-Key-Id': keyId,
    'X-Crm-Timestamp': timestamp,
    'X-Crm-Nonce': nonce,
    'X-Crm-Body-Sha256': bodyHash,
    'X-Crm-Signature': signature,
  },
  body,
});

console.log(response.status, await response.json());