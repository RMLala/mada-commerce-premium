const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const pageErrors = [];
  let identityCalls = 0;
  let failNextSnapshot = false;
  let delayNextSnapshotGet = false;
  let snapshot = null;
  let revision = 0;
  let putCount = 0;
  let trialDurationHours = null;
  let failTrial = false;
  const cors = {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, POST, PUT, OPTIONS',
    'access-control-allow-headers': 'Authorization, Content-Type',
    'content-type': 'application/json; charset=utf-8'
  };
  const json = (body, status = 200) => ({ status, headers: cors, body: JSON.stringify(body) });

  await page.route('https://appforge-license-api.lalainaadclick.workers.dev/**', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const method = request.method();
    if (method === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (url.pathname === '/v1/config') {
      return route.fulfill(json({ protocol: 'appforge-license-v1', publicKey: { kty: 'EC', crv: 'P-256', x: 'mock', y: 'mock' } }));
    }
    if (url.pathname === '/v1/trial') {
      if (failTrial) return route.fulfill(json({ error: 'Application inconnue ou inactive.' }, 404));
      const startedAt = new Date();
      const expiresAt = new Date(startedAt.getTime() + 168 * 3600000);
      trialDurationHours = (expiresAt.getTime() - startedAt.getTime()) / 3600000;
      return route.fulfill(json({ ok: true, active: true, token: 'mock-trial-proof', startedAt: startedAt.toISOString(), expiresAt: expiresAt.toISOString() }));
    }
    if (url.pathname === '/v1/status') {
      return route.fulfill(json({ active: true, kind: 'trial', licenseType: 'trial', expiresAt: new Date(Date.now() + 168 * 3600000).toISOString() }));
    }
    if (url.pathname === '/v1/identity/status') {
      identityCalls++;
      return route.fulfill(json({ error: 'Identity endpoints require a paid licence.' }, 403));
    }
    if (url.pathname === '/v1/cloud/token') {
      return route.fulfill(json({ ok: true, enabled: true, token: 'mock-cloud-token', expiresAt: new Date(Date.now() + 5 * 3600000).toISOString() }));
    }
    if (url.pathname === '/v1/cloud/snapshot' && method === 'GET') {
      if (delayNextSnapshotGet) {
        delayNextSnapshotGet = false;
        await new Promise(resolve => setTimeout(resolve, 900));
      }
      if (failNextSnapshot) {
        failNextSnapshot = false;
        return route.fulfill(json({ error: 'Temporary network failure' }, 503));
      }
      return route.fulfill(json({ ok: true, snapshot, revision, updatedAt: snapshot ? new Date().toISOString() : null }));
    }
    if (url.pathname === '/v1/cloud/snapshot' && method === 'PUT') {
      snapshot = request.postDataJSON().snapshot;
      revision++;
      putCount++;
      return route.fulfill(json({ ok: true, revision, updatedAt: new Date().toISOString() }));
    }
    return route.fulfill(json({ error: 'Unexpected mock route: ' + method + ' ' + url.pathname }, 404));
  });

  page.on('pageerror', error => pageErrors.push(error.message));
  const htmlPath = path.resolve(__dirname, '../../../gestion_commerce_standalone.html');
  try {
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.querySelector('#cloudStatus')?.textContent.includes('Activez votre licence AppForge'), { timeout: 15000 });
    await page.locator('[data-view="settings"]').first().click();

    await page.locator('#themeSelect').selectOption('dark');
    assert.equal(await page.locator('body').evaluate(el => el.classList.contains('theme-dark')), true, 'dark theme should apply immediately');
    await page.locator('#themeSelect').selectOption('warm');
    assert.equal(await page.locator('body').evaluate(el => el.classList.contains('theme-warm')), true, 'warm theme should apply immediately');
    await page.locator('#themeSelect').selectOption('light');
    assert.equal(await page.locator('body').evaluate(el => el.classList.contains('theme-dark') || el.classList.contains('theme-warm')), false, 'light theme should clear other theme classes');

    await page.locator('#startTrial').click();
    await page.waitForFunction(() => document.querySelector('#cloudBadge')?.textContent === 'Cloud vérifié', { timeout: 20000 });
    assert.equal(identityCalls, 0, 'trial flow must not call paid-only identity status');
    assert.equal(trialDurationHours, 168, 'trial duration must be exactly seven days (168 hours)');
    assert.equal(await page.locator('#syncNow').isEnabled(), true, 'sync button should be enabled after verified trial');

    failTrial = true;
    await page.locator('#startTrial').click();
    await page.waitForFunction(() => document.querySelector('#toast')?.textContent.includes('Application inconnue ou inactive.'));
    assert.equal(await page.locator('#cloudStatus').textContent(), 'Application inconnue ou inactive.', 'Worker rejection must be visible in Cloud status');
    await page.waitForFunction(() => !document.querySelector('#startTrial')?.disabled);
    assert.equal(await page.locator('#startTrial').isDisabled(), false, 'trial button must be re-enabled after a rejected request');
    failTrial = false;
    await page.locator('#startTrial').click();
    await page.waitForFunction(() => document.querySelector('#cloudBadge')?.textContent === 'Cloud vérifié', { timeout: 20000 });

    failNextSnapshot = true;
    await page.locator('#syncNow').click();
    await page.waitForFunction(() => document.querySelector('#cloudBadge')?.textContent === 'Action requise', { timeout: 15000 });
    assert.equal(await page.locator('#syncNow').isEnabled(), true, 'sync button must remain retryable after a transient failure');

    await page.locator('#syncNow').click();
    await page.waitForFunction(() => document.querySelector('#cloudBadge')?.textContent === 'Cloud vérifié', { timeout: 20000 });
    assert.equal(identityCalls, 0, 'retry on trial must still bypass paid-only identity status');

    await page.waitForFunction(() => {
      const key = Object.keys(localStorage).find(k => k.endsWith(':cloud-outbox'));
      return document.querySelector('#cloudLastSync')?.textContent !== 'Jamais' &&
        (!key || JSON.parse(localStorage.getItem(key) || '[]').length === 0);
    }, null, { timeout: 20000 });

    const beforeAutoSync = putCount;
    delayNextSnapshotGet = true;
    await page.locator('#syncNow').click();
    await page.waitForTimeout(120);
    await page.locator('#companyName').fill('Smoke Test Commerce');
    await page.locator('#saveCompany').click();
    await page.waitForFunction(() => document.querySelector('#companyBrand')?.textContent === 'Smoke Test Commerce', { timeout: 10000 });
    await page.waitForFunction(() => {
      const key = Object.keys(localStorage).find(k => k.endsWith(':cloud-outbox'));
      return document.querySelector('#companyBrand')?.textContent === 'Smoke Test Commerce' &&
        (!key || JSON.parse(localStorage.getItem(key) || '[]').length === 0);
    }, null, { timeout: 20000 });
    assert.ok(putCount > beforeAutoSync, 'saving company settings during an in-flight sync should be uploaded on the follow-up sync');
    assert.equal(snapshot?.settings?.company, 'Smoke Test Commerce', 'the concurrent company-name edit must reach the Cloud snapshot');

    await page.locator('[data-view="contacts"]').first().click();
    await page.locator('#newContact').click();
    assert.equal(await page.locator('#modalBackdrop').evaluate(el => el.classList.contains('show')), true, 'new contact button should open its form');
    await page.locator('#cancelModal').click();
    assert.equal(await page.locator('#modalBackdrop').evaluate(el => el.classList.contains('show')), false, 'cancel button should close the form');

    await page.locator('[data-view="orders"]').first().click();
    await page.locator('#newCourier').click();
    await page.locator('#formFields [name="courierName"]').fill('Test Livreur');
    await page.locator('#formFields [name="commissionRate"]').fill('5');
    await page.locator('#entryForm button[type="submit"]').click();
    await page.locator('[data-view="stock"]').first().click();
    await page.locator('[data-action="new-product"]').click();
    await page.locator('#formFields [name="name"]').fill('Produit commande test');
    await page.locator('#formFields [name="type"]').selectOption({label:'Produit physique'});
    await page.locator('#formFields [name="qty"]').fill('10');
    await page.locator('#formFields [name="cost"]').fill('1000');
    await page.locator('#formFields [name="price"]').fill('2000');
    await page.locator('#formFields [name="wholesalePrice"]').fill('1800');
    await page.locator('#entryForm button[type="submit"]').click();
    await page.locator('[data-view="orders"]').first().click();
    await page.locator('[data-action="new-order"]').click();
    await page.locator('#formFields [name="customer"]').fill('Client Test');
    await page.locator('#formFields [name="phone"]').fill('0341111111');
    await page.locator('#formFields [name="address"]').fill('Antananarivo');
    await page.locator('#entryForm button[type="submit"]').click();
    assert.equal(await page.locator('#orderRows [data-order-assign]').count(),1,'new order is saved and exposes courier assignment');
    await page.locator('[data-order-assign]').click();
    await page.locator('#formFields [name="courier"]').selectOption({label:'Test Livreur'});
    await page.locator('#entryForm button[type="submit"]').click();
    await page.locator('[data-order-remit]').click();
    await page.locator('#formFields [name="customerCollected"]').fill('2000');
    await page.locator('#formFields [name="commission"]').fill('100');
    await page.locator('#formFields [name="amountRemitted"]').fill('900');
    await page.locator('#entryForm button[type="submit"]').click();
    assert.equal(await page.locator('#courierDue').evaluate(el => el.textContent.replace(/\D/g,'')),'1000','partial remittance should leave a courier balance');
    await page.locator('[data-order-remit]').click();
    await page.locator('#formFields [name="customerCollected"]').fill('0');
    await page.locator('#formFields [name="commission"]').fill('0');
    await page.locator('#formFields [name="amountRemitted"]').fill('1000');
    await page.locator('#entryForm button[type="submit"]').click();
    assert.equal(await page.locator('#courierDue').evaluate(el => el.textContent.replace(/\D/g,'')),'0','a later remit-only entry should clear the balance');
    assert.match(await page.locator('#expenseBreakdown').innerText(),/Commissions/);
    assert.match(await page.locator('#commerceBalance').innerText(),/Résultat estimé après charges/);
    assert.deepEqual(pageErrors, [], 'application must not throw browser runtime errors');
    console.log(JSON.stringify({ ok: true, checks: ['themes', 'seven-day trial', 'paid-only identity bypass', 'Cloud retry', 'preserve concurrent local edit during sync', 'follow-up Cloud upload', 'new contact modal', 'cancel modal', 'no runtime exceptions'], putCount, identityCalls }));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
