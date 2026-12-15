import test from 'node:test';
import assert from 'node:assert/strict';
import * as drive from '../public/drive.js';
const scope='https://www.googleapis.com/auth/drive.file';
function mock({permissionId='account-A',response={access_token:'mock-token',scope,expires_in:3600},status=200}={}){
  globalThis.google={accounts:{oauth2:{initTokenClient(opts){assert.equal(opts.scope,scope);return {requestAccessToken(args){assert.equal(args.prompt,'select_account');opts.callback(response);}}}}}};
  globalThis.fetch=async (url,opts)=>{assert.match(url,/\/about\?fields=user/);assert.equal(opts.headers.Authorization,'Bearer mock-token');return new Response(JSON.stringify({user:{permissionId,emailAddress:'test@example.invalid',displayName:'Teste'}}),{status});};
}
test('Drive: authorization, account binding, denial and disconnect (mocked)',async()=>{
  const originalFetch=globalThis.fetch;
  try{
    await assert.rejects(drive.connect(''),/configuração/);
    mock();const account=await drive.connect('test-client');assert.equal(account.permissionId,'account-A');assert.equal(drive.connected(),true);
    mock();await drive.connect('test-client',account);assert.equal(drive.account().permissionId,'account-A');
    mock({permissionId:'account-B'});await assert.rejects(drive.connect('test-client',account),/mesma conta/);assert.equal(drive.connected(),false);assert.equal(drive.account(),null);
    mock({response:{error:'access_denied'}});await assert.rejects(drive.connect('test-client'),/não concedida/);
    mock({response:{access_token:'mock-token',scope:'other',expires_in:3600}});await assert.rejects(drive.connect('test-client'),/Permissão/);
    mock();await drive.connect('test-client',account);drive.disconnect();assert.equal(drive.connected(),false);assert.equal(drive.account(),null);
  }finally{drive.disconnect();delete globalThis.google;globalThis.fetch=originalFetch;}
});
