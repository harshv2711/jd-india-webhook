# GitHub Webhook Pull Service

This service listens for GitHub `push` webhook events and runs a `git pull` for pushes to the `master` branch.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from the template:
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm start
   ```

## Environment variables

- `PORT`: webhook server port (default `3000`)
- `WEBHOOK_SECRET`: GitHub webhook secret for signature validation
- `REPO_URL`: repo to sync (default `https://github.com/Pivot-Mkg/jd-ind.git`)
- `REPO_BRANCH`: branch to watch (default `master`)
- `TARGET_DIR`: local directory for clone/pull (default `./jd-ind`)

## GitHub webhook settings

Set webhook URL to:

`http://<your-server>:3000/webhook`

Use:

- Content type: `application/json`
- Secret: same value as `WEBHOOK_SECRET`
- Event: `Just the push event`

The service will:

- ignore non-`push` events
- ignore pushes not targeting `refs/heads/master`
- clone the repo if missing
- otherwise run `git pull origin master` in `TARGET_DIR`
