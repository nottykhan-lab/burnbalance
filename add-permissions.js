const fs = require('fs');
const p = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(p, 'utf8');
['POST_NOTIFICATIONS','SCHEDULE_EXACT_ALARM','USE_EXACT_ALARM','VIBRATE','RECEIVE_BOOT_COMPLETED'].forEach(n => {
  const full = 'android.permission.' + n;
  if (!x.includes(full)) x = x.replace('</manifest>', '    <uses-permission android:name="' + full + '" />\n</manifest>');
});
fs.writeFileSync(p, x);
console.log('Permissions added to AndroidManifest.xml');
