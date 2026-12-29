import {test} from "node:test";
import assert from "node:assert/strict";
import {type Entry,emptyBrief,emptyEditing} from "../src/data/brief";
import {inboxRows,totals,remaining,type QueueOptions} from "../src/lib/desk-summary";
const row=(patch:Partial<Entry>):Entry=>({...emptyBrief(),...emptyEditing,budgetCurrency:"INR",activity:[],ref:"WB-test",id:"test",created:"2026-12-25",modified:"2026-12-26",rev:1,...patch});
const rows=[
 row({source:"Pineform",stage:"Won",quote:90.99,received:22.23,nextDate:"2026-12-25"}),
 row({source:"Second Bell",stage:"Quoted",quote:10,owner:"Arjun"}),
 row({stage:"Delivered",quote:112,received:2,nextDate:"2026-12-23"}),
 row({stage:"Spam",quote:100,received:100,nextDate:"2026-12-24"}),
 row({stage:"Closed",quote:1,received:1,nextDate:"2026-12-21"}),
 row({stage:"Won",quote:4.6,received:7.3,nextDate:"2027-02-22"}),
 row({stage:"Won",quote:150,received:50,currency:"USD"})
];
const base:QueueOptions={term:"",source:"All",owner:"All",status:"All",sort:"newest",currency:"INR",today:"2026-12-30"};
test("Money is separated by currency, receipt and stage, and overpayment cannot cancel another balance",()=>{
 assert.deepEqual(totals(rows,"INR"),{quoted:10,balance:178.76,received:32.53});
 assert.deepEqual(totals(rows,"USD"),{quoted:0,balance:100,received:50});
 assert.equal(remaining(rows[5]),0);
 assert.equal(remaining(rows[1]),0);
});
test("The inbox includes delivered follow-ups and respects source, currency, sort, stage and owner",()=>{
 const pick=(options:Partial<QueueOptions>)=>inboxRows(rows,{...base,...options});
 assert.deepEqual(pick({status:"Due",sort:"next"}),[rows[2],rows[0]]);
 assert.deepEqual(pick({status:"Balance"}),[rows[0],rows[2]]);
 assert.deepEqual(pick({status:"Balance",currency:"USD"}),[rows[6]]);
 assert.deepEqual(pick({status:"Receipt"}),[rows[0],rows[2],rows[4],rows[5]]);
 assert.deepEqual(pick({status:"Estimate",owner:"Arjun",source:"Second Bell"}),[rows[1]]);
 assert.deepEqual(pick({status:"Won",source:"Second Bell"}),[]);
 assert.deepEqual(pick({status:"Won",term:"Pineform"}),[rows[0]]);
});
