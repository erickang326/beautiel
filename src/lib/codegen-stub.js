// Stub for @protobufjs/codegen - avoids Function() constructor in Cloudflare Workers
// Safe because firebase/firestore client SDK is only called in useEffect (client-side)
"use strict";
module.exports = codegen;

function codegen(functionParams, functionName) {
  if (typeof functionParams === "string") {
    functionName = functionParams;
    functionParams = undefined;
  }

  function Codegen(formatStringOrScope) {
    if (typeof formatStringOrScope !== "string") {
      return function() {};
    }
    return Codegen;
  }

  Codegen.toString = function() {
    return "function " + (functionName || "") + "(" + (functionParams && functionParams.join(",") || "") + "){}";
  };

  return Codegen;
}

codegen.verbose = false;
