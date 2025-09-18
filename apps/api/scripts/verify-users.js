const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Open the database
const dbPath = path.join(__dirname, '..', 'prisma', 'dev.db');
const db = new sqlite3.Database(dbPath);

// Query users
db.all(`SELECT id, email, name, role FROM User`, [], (err, rows) => {
  if (err) {
    console.error('Error querying database:', err);
    return;
  }
  
  console.log('Test Users:');
  console.log('============');
  rows.forEach(row => {
    console.log(`Name: ${row.name}`);
    console.log(`Email: ${row.email}`);
    console.log(`Role: ${row.role}`);
    console.log(`Password: password`);
    console.log('------------');
  });
  
  console.log('\nUse these credentials to test the application:');
  console.log('- Admin: admin@neliumdesk.local / password');
  console.log('- Agent: agent@neliumdesk.local / password');
  console.log('- Requester: requester@neliumdesk.local / password');
  
  db.close();
});