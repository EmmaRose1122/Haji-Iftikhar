import assert from 'node:assert/strict';
import test from 'node:test';
import {
  claimFirstRunAdminCredentials,
  getLocalAuthStatus,
  issueAdminBearerToken,
  verifyAdminBearerToken,
  verifyLocalAdminCredentials,
} from './admin-auth';

test('first-run claim locks immediately and verifies username + passcode', () => {
  const prevUser = process.env.ADMIN_USERNAME;
  const prevPass = process.env.ADMIN_PASSCODE;
  delete process.env.ADMIN_USERNAME;
  delete process.env.ADMIN_PASSCODE;

  try {
    const initialStatus = getLocalAuthStatus();
    assert.equal(initialStatus.needsSetup, true);

    const badUser = claimFirstRunAdminCredentials('ab', 'secret123');
    assert.equal(badUser.ok, false);

    const claim = claimFirstRunAdminCredentials('TestAdmin', 'Pass@9876');
    assert.equal(claim.ok, true);

    const secondClaim = claimFirstRunAdminCredentials('other', 'Pass@9876');
    assert.equal(secondClaim.ok, false);

    assert.equal(verifyLocalAdminCredentials('testadmin', 'Pass@9876'), true);
    assert.equal(verifyLocalAdminCredentials('wronguser', 'Pass@9876'), false);
    assert.equal(verifyLocalAdminCredentials('testadmin', 'wrongpass'), false);
  } finally {
    if (prevUser !== undefined) process.env.ADMIN_USERNAME = prevUser;
    if (prevPass !== undefined) process.env.ADMIN_PASSCODE = prevPass;
  }
});

test('environment ADMIN_USERNAME and ADMIN_PASSCODE override claimed credentials', () => {
  const prevUser = process.env.ADMIN_USERNAME;
  const prevPass = process.env.ADMIN_PASSCODE;
  process.env.ADMIN_USERNAME = 'EnvUser';
  process.env.ADMIN_PASSCODE = 'EnvPass#42';

  try {
    const status = getLocalAuthStatus();
    assert.equal(status.envConfigured, true);
    assert.equal(status.needsSetup, false);
    assert.equal(status.usernameRequired, true);

    assert.equal(verifyLocalAdminCredentials('envuser', 'EnvPass#42'), true);
    assert.equal(verifyLocalAdminCredentials('wrong', 'EnvPass#42'), false);
    assert.equal(verifyLocalAdminCredentials('envuser', 'wrong'), false);
  } finally {
    if (prevUser === undefined) delete process.env.ADMIN_USERNAME;
    else process.env.ADMIN_USERNAME = prevUser;
    if (prevPass === undefined) delete process.env.ADMIN_PASSCODE;
    else process.env.ADMIN_PASSCODE = prevPass;
  }
});

test('issued Bearer tokens verify cleanly and reject tampering', () => {
  const token = issueAdminBearerToken();
  assert.equal(verifyAdminBearerToken(token), true);
  assert.equal(verifyAdminBearerToken(`${token}x`), false);
  assert.equal(verifyAdminBearerToken('invalid.token'), false);
  assert.equal(verifyAdminBearerToken(null), false);
});
