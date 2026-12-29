import type {Config,Context} from "@netlify/functions";
import {handle} from "../../server/http";
import {database} from "../../server/netlify";

export default function handler(req:Request,ctx:Context) {
  return handle("desk", req, { store:()=>database(ctx.deploy.context), env:process.env, defer:promise=>ctx.waitUntil(promise) });
}

export const config:Config={
  path:"/api/desk",
  rateLimit:{action:"rate_limit",aggregateBy:["ip","domain"],windowLimit:90,windowSize:60}
};
