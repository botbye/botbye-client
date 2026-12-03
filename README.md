# @botbye/client

[BotBye!](https://botbye.com) browser client library.

Full documentation: https://botbye.com/docs/client-side/npm-module

## Install

```bash
npm i @botbye/client
```

or

```bash
yarn add @botbye/client
```

## Configuration

Call `initChallenges` with your project `client-key`:

```javascript
import { initChallenges } from "@botbye/client";

const runChallenge = await initChallenges({
    // Use your client-key
    clientKey: "00000000-0000-0000-0000-000000000000"
});
```

## Usage

Generate token using `runChallenge` and send this token in any convenient way to the backend. For example in `x-botbye-token` header:

```javascript
import { runChallenge } from "@botbye/client";

const botByeToken = await runChallenge();

fetch(
    'https://domain.com',
    {
        method: "POST",
        headers: {
            // "x-botbye-token" is an example — send this token in any convenient way.
            "x-botbye-token": botByeToken
        }
    }
)
```

## Challenge runner

Package also exports `runChallenge` function. Before call it, make sure that `initChallenges` was called earlier.

```javascript
import { initChallenges, runChallenge } from "@botbye/client";

initChallenges({
    // Use your client-key
    clientKey: "00000000-0000-0000-0000-000000000000"
});

...

const botByeToken = await runChallenge()

fetch(
    'https://domain.com',
    {
        method: "POST",
        headers: {
            "x-botbye-token": botByeToken
        }
    }
)
```

## User identification

Call `setUserId` after a successful authentication to associate the current session with a user.
This helps BotBye detect multi-account abuse.

```javascript
import { setUserId } from "@botbye/client";

const response = await login({ username, password });

if (response.userId) {
    setUserId(response.userId);
}
```

## Captcha

When your backend gets `decision: "CHALLENGE"` from BotBye, show a captcha with `runCaptcha`. Call it after
`initChallenges`. It renders the captcha widget into the element you pass and returns a manager:

- `promise` resolves with a new BotBye token once the visitor solves the captcha. Send it to the backend the same way
  as a `runChallenge` token.
- `dispose()` removes the widget; the pending `promise` then rejects.

```javascript
import { runCaptcha } from "@botbye/client";

const captcha = runCaptcha({
  version: "v1",
  element: document.getElementById("captcha-container"),
});

try {
  const botByeToken = await captcha.promise;

  await fetch("https://domain.com", {
    method: "POST",
    headers: { "x-botbye-token": botByeToken },
  });
} catch {
  // the captcha was disposed
}
```

| Option | Type | Description |
|---|---|---|
| `version` | `"v1"` | Captcha version. Required |
| `element` | `HTMLElement` | Container the widget is rendered into. Required |
| `theme` | `string` | Theme name: `darkDefault`, `lightDefault` or a theme from your project's captcha customization |
| `isVertical` | `boolean` | Vertical widget layout |
| `url` | `string` | Origin the widget is loaded from. Defaults to the `api` passed to `initChallenges`, `https://verify.botbye.com` when none |