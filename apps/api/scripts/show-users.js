const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Open the database
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');
const db = new sqlite3.Database(dbPath);

console.log('NeliumDesk Test Credentials');
console.log('===========================');

// Query users
db.all(`SELECT email, name, role FROM User`, [], (err, rows) => {
  if (err) {
    console.error('Error querying database:', err);
    return;
  }
  
  console.log('\nTest Users:');
  rows.forEach(row => {
    console.log(`- ${row.role}: ${row.email} / password`);
  });
  
  console.log('\nUse these credentials to test the application:');
  console.log('1. Admin User: admin@neliumdesk.local / password');
  console.log('2. Agent User: agent@neliumdesk.local / password');
  console.log('3. Requester User: requester@neliumdesk.local / password');
  
  db.close();
});