/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npx wrangler dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npx wrangler deploy` to publish your worker
 *
 * Created using : https://developers.cloudflare.com/workers/get-started/guide/ 
 *
 */

// Constains the bin array
import {bindicator} from "./bindicator.js";

export default {
	async fetch(request, env, ctx) {

    // Ensure user is allowed!
    if (!safeEqual(request.headers.get("X-User-Token"), env.USER_TOKEN)) {
      	return cors(new Response("Unauthorized", { status: 401 }));
    }

	if (request.method === "OPTIONS") {
		console.log("options");	
		return cors(new Response(null, { status: 204 }));
	}

	// Rate limiting middleware (simplified)
	const clientIP = request.headers.get('CF-Connecting-IP')

	const { success } = await env.MY_RATE_LIMITER.limit({ key: clientIP});
	if (!success) {
		return cors(new Response(`429 Failure – rate limit exceeded for ${clientIP}`, { status: 429 }));
	}

	// const h = JSON.stringify(Object.fromEntries(request.headers), null, 2)
	// return cors(new Response(h, {status: 200}));

	// Locate what bin type using todays date
	const days = bindicator();
	let localDate = new Date().toISOString().split("T")[0];
	let result = "";

	//console.log(localDate);
	
	days.forEach(item => {
		if(item["date"] === localDate) {
		  	//console.log(item["bins"]);
		  	result = item["bins"];
		}
	});

	if (result.length > 0) {
	  	return cors(new Response(result, {status: 200}));
	} else {
		return cors(new Response("Not found", {status: 404}));
	}

  },
};

// Constant-time comparison (avoids token timing attacks)
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function cors(resp) {
  const r = new Response(resp.body, resp);
  r.headers.set("Access-Control-Allow-Origin", "*");
  r.headers.set("Access-Control-Allow-Headers", "X-User-Token, Content-Type");
  r.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  return r;
}
