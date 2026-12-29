import {mkdir,open} from 'node:fs/promises';
import {randomBytes,createHash} from 'node:crypto';
import {existsSync} from 'node:fs';

if(existsSync('.env.local')||existsSync('.private/local.key')||existsSync('.private/inbox.sqlite')) {
  console.error('Local setup already exists. Retain the original keys with the data they protect.');
  process.exit(1);
}
await mkdir('.private',{recursive:true,mode:0o700});
async function write(name,text) {
  const f=await open(name,'wx',0o600);
  try {await f.writeFile(text)} finally {await f.close()}
}
const owner=randomBytes(32).toString('base64url');
await write('.private/local.key',owner+'\n');
await write('.env.local','WEBBY_ADMIN_SHA256='+createHash('sha256').update(owner).digest('hex')+'\nWEBBY_KEY='+randomBytes(32).toString('hex')+'\n');
console.log('Development credentials created. Open .private/local.key locally for the test desk. Keep it private.');
