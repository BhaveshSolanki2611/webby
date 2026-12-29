import type {Metadata} from "next";
import Desk from "./Desk";
import "./desk.css";
export const metadata:Metadata={title:"Studio inbox",robots:{index:false,follow:false}};
export default function Admin(){return <Desk/>;}
