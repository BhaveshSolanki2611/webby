import type {Metadata} from "next";
import Case from "@/components/Case";
import {films} from "@/data/films";
import Counter from "./Counter";

export const metadata:Metadata={title:"Ember Coffee pickup demo",description:"Try a café pickup from the customer’s phone to a confirmed time at the counter. A Webby studio concept.",alternates:{canonical:"/ember/"}};
export default function Ember(){
  return <Case film={films[0]} title={<>Ember <em>Coffee.</em></>}
    intro="A customer wants two coffees at 4:30 pm. How do you take the order without making them wait on the phone?"
    steps={["Choose one or two cups and request a pickup slot.","Switch to the counter and confirm the time.","See the ticket the customer can show on arrival."]}
    note="A simulation in this tab. It sends no orders or payments."
    ask="Discuss your menu"><Counter/></Case>;
}
