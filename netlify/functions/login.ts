import type {Config,Context} from "@netlify/functions";
import {handle} from "../../server/http";
import {database} from "../../server/netlify";

export default function handler(req:Request,ctx:Context) {
  return handle("login", req, { store:()=>database(ctx.deploy.context), env:process.env, defer:promise=>ctx.waitUntil(promise) });
}

export const config:Config={
  path:"/api/login",
  rateLimit:{action:"rate_limit",aggregateBy:["ip","domain"],windowLimit:6,windowSize:60}
};
