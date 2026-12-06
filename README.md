# Bindicator Cloudflare Worker

<!-- dash-content-start -->

Testing the use of a **Cloudflare Worker** as the end point for my bindicator project using their free tier.

## How It Works

The worker is a simple end point that is called by my ESP32 [C3-Bindicator](https://github.com/m0wmt/C3-bindicator) project to get the bin type.  Currently the bin type for a date is held in the bindicator.js file (needs updating twice a year) which is part of the worker. 

The worker is protected by a USER_TOKEN secret to stop anyone just accessing the URL.  As all this worker can do is return a string of the bin type for todays date it might be over the top but wanted to test in case I use these for anything else.  It also has a very simple rate limiter using the callers IP address.

Used this [guide](https://developers.cloudflare.com/workers/get-started/guide/) to get me started.  Was inspired to have a look by a reddit post on the ESP32 sub-reddit, their project code is available [here](https://github.com/Pixvi/esp32-alarm-gateway).

Used 'curl' for testing and it all worked but when deployed the USER_TOKEN header wasn't being passed to the worker for some reason, all that had changed was moving from local IP to Cloudflare. I installed 'Postman' and it worked first time. Have also tested it via an ESP32 calling the end point, worked first time.

## Getting Started

Create the project
   ```bash
   npm create cloudflare@latest -- bindicator-worker
   ```

Install Wrangler in your Worker project
   ```bash
   npm i -D wrangler@latest
   ```

Deploy the project locally, the USER_TOKEN secret is stored locally in .dev.vars 
   ```bash
   npx wrangler dev
   ```

## Deploying To Production

Login to Cloudflare
   ```bash
   npx wrangler login
   ```

Create the USER_TOKEN secret on Cloudflare
   ```bash
   npx wrangler secret put USER_TOKEN
   ```

Deploy the project to Cloudflare
   ```bash
   npx wrangler deploy
   ```

Monitor the worker live
   ```bash
   npx wrangler tail
   ```

Update Wrangler
   ```bash
   npm i -D wrangler@latest
   ```

## Notes to myself
Updating this instance from the command line didn't work for me so I updated manually by logging in to my instance on cloudflare and deploying manually via; edit code -> deploy.