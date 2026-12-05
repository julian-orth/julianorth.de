// Declarative WebMCP attributes (https://developer.chrome.com/docs/ai/webmcp),
// which describe a form as a tool for AI agents. React passes them through.
/* eslint-disable @typescript-eslint/no-unused-vars -- T must match React's declarations to merge. */
import "react";

declare module "react" {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
  }
  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string;
  }
}
