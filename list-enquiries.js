const { openStore } = require('./enquiry-store');
const db = openStore();
const rows = db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all();
if (!rows.length) console.log('No enquiries received yet.');
for (const row of rows) {
  console.log('\n#' + row.id + '  ' + row.created_at);
  console.log('Name: ' + row.name + '\nEmail: ' + row.email);
  console.log('Interest: ' + (row.interest || 'Not specified') + '\nMessage: ' + row.message);
}
db.close();
