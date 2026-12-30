import type {Metadata} from "next";
import {ArrowLeft, ArrowUpRight} from "lucide-react";
import Appointment from "./Appointment";
import "./appointment.css";

export const metadata:Metadata={
  title:"Visit requests · Booking demo",
  description:"Try booking a salon visit, check-up, café table or gym session. Switch from customer to staff and agree on a time in English or Hindi.",
  alternates:{canonical:"/appointment/"}
};

export default function AppointmentPage(){
  return <section className="wrap visit-case" aria-labelledby="visit-title">
    <div className="visit-top">
      <a className="inline-link" href="/#demos"><ArrowLeft size={17}/> All demos</a>
      <p>Interactive demo · Fictional businesses</p>
    </div>
    <header className="visit-header">
      <h1 id="visit-title">Book a <em>visit.</em></h1>
      <p>Pick a time, then switch sides. See how a front desk confirms a request or suggests a new slot.</p>
    </header>
    <Appointment/>
    <div className="visit-tail">
      <p>Each business keeps its own choices until you reload. Try changing the language halfway through. All locations are imagined and the interiors are AI-generated.</p>
      <a className="pill blue" href="/?brief=visit#contact">Plan my booking page <ArrowUpRight size={17}/></a>
    </div>
  </section>;
}
