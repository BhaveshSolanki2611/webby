import {pageMeta} from "@/lib/page-meta";
import {ArrowLeft, ArrowUpRight} from "lucide-react";
import Appointment from "./Appointment";
import "./appointment.css";

export const metadata=pageMeta("/appointment/",
  "Salon, clinic and café booking website demo",
  "Try requesting a visit, offering a different time and confirming it as the customer. This bilingual booking demo shows both sides of a front desk.");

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
      <a className="demo-reading" href="/guides/booking-website/">When should staff confirm a booking?</a>
    </div>
  </section>;
}
