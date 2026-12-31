import {pageMeta} from "@/lib/page-meta";
import Case from "@/components/Case";
import {films} from "@/data/films";
import Job from "./Job";

export const metadata=pageMeta("/workshop/",
  "Work order approval software demo",
  "See how a workshop tracks a deposit before releasing an order. Try the accounts and workshop roles in a sample production workflow.");
export default function Workshop(){
  return <Case film={films[1]} title={<>Pineform <em>Works.</em></>}
    intro="The order is signed, but the shop floor is waiting. Who can give the crew the go-ahead?"
    steps={["Try releasing the job as Manager before payment.","As Accounts, record the 30% advance.","Switch to Manager and release the work order."]}
    note="A simulation in this tab. No money moves and no order is placed."
    ask="Map your workflow"><Job/></Case>;
}
