const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'gestion_commerce_standalone.html'),'utf8'),asset=fs.readFileSync(path.join(root,'app/src/main/assets/index.html'),'utf8');
test('standalone and Android asset identical',()=>assert.equal(asset,html));
test('dedicated AppForge product ID',()=>{assert.match(html,/APPFORGE_PRODUCT_ID='MADACOMMERCE'/);assert.doesNotMatch(html,/APPFORGE_PRODUCT_ID='GESTION-COMMERCE-MIXTE'/)});
test('central Worker V3 routes configured',()=>{assert.match(html,/https:\/\/appforge-license-api\.lalainaadclick\.workers\.dev/);for(const p of ['/v1/config','/v1/activate','/v1/status','/v1/cloud/token','/v1/cloud/snapshot?resource=default'])assert.ok(html.includes(p))});
test('physical/service/mixed modes retained',()=>{for(const m of ['physical','services','mixed'])assert.ok(html.includes('value="'+m+'"'))});
test('no PWA registration',()=>{assert.doesNotMatch(html,/<link[^>]+rel=["']manifest["']/i);assert.doesNotMatch(html,/serviceWorker\.register/)});
test('Meta API not falsely claimed active',()=>assert.match(html,/aucune publication, lecture Messenger, webhook ou synchronisation Meta automatique n’est activée/i));
test('four-digit new PIN and legacy unlock field',()=>{assert.match(html,/nouveau code PIN doit contenir exactement 4 chiffres/);assert.match(html,/id="unlockPin"/)});
test('embedded JavaScript syntax',()=>{const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(x=>x.trim());assert.ok(scripts.length);for(const [i,s] of scripts.entries()){const r=spawnSync(process.execPath,['--check'],{input:s,encoding:'utf8'});assert.equal(r.status,0,r.stderr||'script '+i)}});
test('Android WebView and Keystore source',()=>{const j=fs.readFileSync(path.join(root,'app/src/main/java/mg/rmlala/gestioncommerce/MainActivity.java'),'utf8');assert.match(j,/file:\/\/\/android_asset\/index\.html/);assert.match(j,/AndroidKeyStore/);assert.match(j,/AES\/GCM\/NoPadding/)});
test('no PWA or obvious embedded signing credentials',()=>{const m=fs.readFileSync(path.join(root,'app/src/main/AndroidManifest.xml'),'utf8');assert.match(m,/android:usesCleartextTraffic="false"/);assert.doesNotMatch(html,/ghp_[A-Za-z0-9]{20,}|AIza[A-Za-z0-9_-]{25,}/)});

test('Mada Commerce uses an isolated storage key and preserves legacy local data',()=>{assert.match(html,/const KEY='mada-commerce-premium-v1'/);assert.match(html,/const LEGACY_KEY='gestion-commerce-mixte-v1'/);assert.match(html,/localStorage\.setItem\(KEY,raw\)/);assert.match(html,/sauvegarde-mada-commerce-/)});

test('product sharing action is available in the standalone and Android bridge',()=>{assert.match(html,/data-share-product/);assert.match(html,/async function shareProduct\(/);assert.match(html,/navigator\.share/);const j=fs.readFileSync(path.join(root,'app/src/main/java/mg/rmlala/gestioncommerce/MainActivity.java'),'utf8');assert.match(j,/@JavascriptInterface public boolean shareText\(String text\)/)});
