import { DatabaseSync } from "node:sqlite";
import type { Store } from "../server/store";

export function sqlite(file=":memory:") {
  const db=new DatabaseSync(file);
  db.exec("PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS objects (k TEXT PRIMARY KEY, v INTEGER NOT NULL, data TEXT NOT NULL) WITHOUT ROWID;");
  const read=db.prepare("SELECT data as body, CAST(v AS TEXT) AS version FROM objects WHERE k=?");
  const add=db.prepare("INSERT OR IGNORE INTO objects (k,v,data) VALUES (?,1,?)");
  const change=db.prepare("UPDATE objects SET data=?, v=v+1 WHERE k=? AND v=?");
  const del=db.prepare("DELETE FROM objects WHERE k=?");
  const list=db.prepare("SELECT substr(k,7) AS id FROM objects WHERE k >= 'brief/' AND k < ? ORDER BY k DESC LIMIT 26");
  const storage:Store={
    async read(k){const r=read.get(k);return r?{body:String(r.body),version:String(r.version)}:null;},
    async add(k,data){return add.run(k,data).changes===1;},
    async replace(k,data,v){return change.run(data,k,v).changes===1;},
    async remove(k){del.run(k);},
    async ids(before){return list.all(before?"brief/"+before:"brief0").map(row=>String(row.id));}
  };
  return {db,storage};
}
