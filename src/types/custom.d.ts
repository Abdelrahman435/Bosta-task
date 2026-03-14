declare module "xss-clean" {
  import { RequestHandler } from "express";
  function xss(): RequestHandler;
  export default xss;
}

declare module "json2csv" {
  export function parse(data: any[]): string;
}
