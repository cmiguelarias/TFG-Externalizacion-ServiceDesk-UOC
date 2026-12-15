// Run: node --test tests/measurement-protection.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import {validMeasurements,readMeasurements,persistMeasurements,readRecoveryFile,restoreMeasurements} from "../src/measurement-protection.mjs";
const headers=["year","month","test"], row={year:2027,month:1,test:2}, newer={...row,test:3}, entry={at:"2026-12-15",period:"2027-01",reason:"prueba",changes:[]};
const storage=(values={},fail=()=>false)=>{const m=new Map(Object.entries(values));return {m,getItem(k){if(fail("get",k))throw Error("read");return m.get(k)??null},setItem(k,v){if(fail("set",k))throw Error("quota");m.set(k,v)},removeItem(k){if(fail("remove",k))throw Error("remove");m.delete(k)}}};
for(const [name,raw,status] of [["missing",null,"missing"],["empty","[]","valid"],["valid",JSON.stringify([row]),"valid"],["broken","{broken","invalid"],["object","{}","invalid"],["fractional",JSON.stringify([{...row,month:1.5}]),"invalid"],["duplicate",JSON.stringify([row,row]),"invalid"]])test("read "+name,()=>{const s=storage(raw===null?{}:{m:raw});const got=readMeasurements(s,"m",headers,[row]);assert.equal(got.status,status);assert.equal(s.getItem("m"),raw);if(status==="invalid"||name==="empty")assert.deepEqual(got.rows,[])});
test("read failure",()=>{const s=storage({m:"original"},()=>true);assert.equal(readMeasurements(s,"m",headers,[row]).status,"unavailable");assert.equal(s.m.get("m"),"original")});
const original=JSON.stringify([row]);
const save=(s,expected=original)=>persistMeasurements(s,"m","l",expected,[newer],[entry],headers);
test("save and log",()=>{const s=storage({m:original});assert.equal(save(s).ok,true);assert.deepEqual(JSON.parse(s.getItem("m")),[newer]);assert.deepEqual(JSON.parse(s.getItem("l")),[entry])});
test("concurrent change",()=>{const s=storage({m:"[]"});assert.equal(save(s).blocked,true);assert.equal(s.getItem("m"),"[]")});
test("corrupt original",()=>{const s=storage({m:"{broken"});assert.equal(save(s,"{broken").ok,false);assert.equal(s.getItem("m"),"{broken")});
test("corrupt log",()=>{const s=storage({m:original,l:"{}"});assert.equal(save(s).blocked,true);assert.equal(s.getItem("l"),"{}");assert.equal(s.getItem("m"),original)});
test("quota on measurements",()=>{const s=storage({m:original},(op,k)=>op==="set"&&k==="m");assert.equal(save(s).ok,false);assert.equal(s.getItem("m"),original)});
test("quota on log restores measurements",()=>{const s=storage({m:original},(op,k)=>op==="set"&&k==="l");assert.equal(save(s).ok,false);assert.equal(s.getItem("m"),original)});
test("failed rollback blocks editing",()=>{let writes=0;const s=storage({m:original},(op,k)=>op==="set"&&(k==="l"||(k==="m"&&++writes>1)));assert.equal(save(s).blocked,true);assert.equal(JSON.parse(s.getItem("m:backup-v1")).raw,original)});
test("first explicit save",()=>{const s=storage();assert.equal(save(s,null).ok,true)});
test("invalid candidate",()=>{const s=storage({m:original});assert.equal(persistMeasurements(s,"m","l",original,[row,row],[entry],headers).ok,false);assert.equal(s.getItem("m"),original)});

const backupFile=(raw=original,logRaw=null,key="m",logKey="l")=>JSON.stringify({format:"CMIS-measurements-backup",version:1,key,logKey,raw,logRaw});
test("preventive backup contains original",()=>{const s=storage({m:original});assert.equal(save(s).ok,true);assert.equal(JSON.parse(s.getItem("m:backup-v1")).raw,original)});
test("backup quota blocks save",()=>{const s=storage({m:original},(op,k)=>op==="set"&&k==="m:backup-v1");assert.equal(save(s).ok,false);assert.equal(s.getItem("m"),original)});
test("recovery validates service and environment",()=>{assert.throws(()=>readRecoveryFile(backupFile(original,null,"other"),"m","l",headers));assert.deepEqual(readRecoveryFile(backupFile(),"m","l",headers).rows,[row])});
test("recovery rejects malformed data and history",()=>{assert.throws(()=>readRecoveryFile(backupFile("{broken"),"m","l",headers));assert.throws(()=>readRecoveryFile(backupFile(original,"{}"),"m","l",headers))});
test("restore corrupt original and preserve raw",()=>{const s=storage({m:"{broken",l:"bad"});assert.equal(restoreMeasurements(s,"m","l","{broken","bad",[row],[entry],headers).ok,true);assert.equal(s.getItem("m"),original);assert.equal(JSON.parse(s.getItem("m:backup-v1")).raw,"{broken");assert.equal(JSON.parse(s.getItem("m:backup-v1")).logRaw,"bad")});
test("restore detects stale original",()=>{const s=storage({m:"[]"});assert.equal(restoreMeasurements(s,"m","l",original,null,[row],[],headers).ok,false);assert.equal(s.getItem("m"),"[]")});
test("restore backup quota preserves original",()=>{const s=storage({m:"bad"},(op,k)=>op==="set"&&k==="m:backup-v1");assert.equal(restoreMeasurements(s,"m","l","bad",null,[row],[],headers).ok,false);assert.equal(s.getItem("m"),"bad")});
test("restore log quota rolls back",()=>{const s=storage({m:"bad"},(op,k)=>op==="set"&&k==="l");assert.equal(restoreMeasurements(s,"m","l","bad",null,[row],[],headers).ok,false);assert.equal(s.getItem("m"),"bad")});
