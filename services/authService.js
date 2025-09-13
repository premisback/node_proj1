
const db = require('./db');


function loginUser(username, password, callback) {
  db.query(
    'SELECT * FROM users WHERE username = ? AND password = ? AND status = "A"',
    [username, password],
    (err, results) => {
      if (err) return callback(err);
      if (results.length > 0) {
        const user = results[0];
        db.query(
          'SELECT dept FROM dept WHERE username = ?',
          [username],
          (deptErr, deptResults) => {
            if (deptErr) return callback(deptErr);
            user.departments = deptResults.map(row => row.dept);
            callback(null, user);
          }
        );
      } else {
        callback(null, null);
      }
    }
  );
}

module.exports = { loginUser };
