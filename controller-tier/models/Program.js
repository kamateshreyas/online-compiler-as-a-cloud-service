import db from "../db.js";

export const saveProgram = (user_id, language, code, output) => {
  db.query("INSERT INTO programs(user_id,language,code,output) VALUES(?,?,?,?)",
    [user_id, language, code, output]);
};

export const getHistory = (user_id, callback) => {
  db.query("SELECT * FROM programs WHERE user_id=? ORDER BY timestamp DESC",
    [user_id], callback);
};
