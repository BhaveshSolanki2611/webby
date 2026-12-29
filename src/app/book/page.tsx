import type {Metadata} from "next";
export const metadata:Metadata={title:"Request a demo",robots:{index:false},alternates:{canonical:"/"}};
export default function Book(){
 return <section className="wrap missing"><meta httpEquiv="refresh" content="0; url=/#contact"/><h1>Talk to Webby.</h1><a className="pill blue" href="/#contact">Start a project</a></section>;
}
