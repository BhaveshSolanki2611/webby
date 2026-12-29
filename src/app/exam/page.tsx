import type {Metadata} from "next";
import Case from "@/components/Case";
import {films} from "@/data/films";
import Test from "./Test";

export const metadata:Metadata={title:"Second Bell · Practice test demo",description:"See what happens when a student submits a test with an unreliable connection. Three practice questions and a safe retry.",alternates:{canonical:"/exam/"}};
export default function Exam(){
  return <Case film={films[2]} title={<>Second <em>Bell.</em></>}
    intro="A student taps submit. The Wi-Fi drops. Can they check their score without submitting a second attempt?"
    steps={["Answer three questions and submit the test.","Watch the simulated connection drop after the save.","Retry the same attempt and review your answers."]}
    note="A simulation in this tab. Refreshing clears your answers and result."
    ask="Plan a learning app"><Test/></Case>;
}
