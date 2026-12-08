---
title: "May another agent call agy? We stopped when it seemed banned, and went back when the terms changed"
description: "We called Antigravity's CLI (agy) from Claude Code and scripts to write problems and make images. In November we learned the personal-plan terms might forbid it and stopped everything. In December section 6 was rewritten and calling it as a subagent became explicitly allowed. What is allowed, what is still banned, and where we drew our line."
category: "ai"
tags: ["Antigravity","agy","Claude Code","Terms","AI agents"]
minutes: 12
type: "Decision record"
level: "For people calling an AI CLI from another agent or a script"
takeaway: "Antigravity's current terms explicitly allow running the unmodified agy headless (agy -p), calling it as a tool or subagent from another harness, and wrapping it in another interface over ACP. What stays banned: using agy as a raw model proxy, using its credentials in other tools, and sharing entitlements between people."
order: 24
sources:
  - { title: "Google Antigravity — Additional Terms", url: "https://antigravity.google/terms" }
  - { title: "Google Antigravity — Plans", url: "https://antigravity.google/docs/plans?app=cli" }
  - { title: "InfoWorld — Google limits Antigravity bans to the coding tool, spells out banned agent setups (2026-12-02)", url: "https://infoworld.com/article/4255695/google-limits-antigravity-bans-to-the-coding-tool-spells-out-banned-agent-setups.html" }
---

## The results first

The math practice on [paibot.app](https://paibot.app/) has AI write problems and lessons, and another AI check and review them. One of the writers was the CLI of Google's Antigravity, `agy`, called from Claude Code and scripts with `agy -p`, taking back the result.

<figure class="diagram"><svg viewBox="0 0 400 356" role="img" aria-labelledby="at-t"><title id="at-t">From stopping agy calls to allowing them again</title><defs><filter id="at-sh" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000" flood-opacity=".10"/></filter><linearGradient id="at-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.09"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient><marker id="at-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" class="d-arrowhead"/></marker></defs><g class="k-w"><rect x="24" y="8" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="34" r="14" class="d-badge"/></g><g class="k-w"><g transform="translate(39,25) scale(.75)" class="d-ico"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></g></g><text x="70" y="32" class="d-ntitle">Nov 13: stop calling it automatically</text><text x="70" y="47" class="d-nsub">old section 6 read as a ban; a suspension costs a lot</text><path d="M200 62 V78" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1s" repeatCount="indefinite" path="M200 62 V78"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1s" repeatCount="indefinite"/></circle><g class="k-n"><rect x="24" y="80" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="106" r="14" class="d-badge"/></g><g class="k-n"><g transform="translate(39,97) scale(.75)" class="d-ico"><path d="M4 12h11M11 8l4 4-4 4M19 5v14"/></g></g><text x="70" y="104" class="d-ntitle">Claude Code writes, Codex reviews</text><text x="70" y="119" class="d-nsub">scripts switched the same day</text><path d="M200 134 V150" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1.5s" repeatCount="indefinite" path="M200 134 V150"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1.5s" repeatCount="indefinite"/></circle><g class="k-n"><rect x="24" y="152" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="178" r="14" class="d-badge"/></g><g class="k-n"><g transform="translate(39,169) scale(.75)" class="d-ico"><path d="M4 5h16v11H9l-5 4z"/></g></g><text x="70" y="176" class="d-ntitle">Nov 28: a suspension post spreads</text><text x="70" y="191" class="d-nsub">Google: not caused by Antigravity use</text><path d="M200 206 V222" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0s" repeatCount="indefinite" path="M200 206 V222"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0s" repeatCount="indefinite"/></circle><g class="k-ok"><rect x="24" y="224" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="250" r="14" class="d-badge"/></g><g class="k-ok"><g transform="translate(39,241) scale(.75)" class="d-ico"><path d="M7 3h7l4 4v14H7zM14 3v4h4M9.5 12h6M9.5 16h6"/></g></g><text x="70" y="248" class="d-ntitle">Early Dec: section 6 is rewritten</text><text x="70" y="263" class="d-nsub">subagents, headless and ACP allowed</text><path d="M200 278 V294" class="d-path" marker-end="url(#at-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0.5s" repeatCount="indefinite" path="M200 278 V294"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0.5s" repeatCount="indefinite"/></circle><g class="k-ok"><rect x="24" y="296" width="352" height="52" rx="11" class="d-node" filter="url(#at-sh)"/><circle cx="48" cy="322" r="14" class="d-badge"/></g><g class="k-ok"><g transform="translate(39,313) scale(.75)" class="d-ico"><path d="M5 12.5l4.5 4.5L19 7"/></g></g><text x="70" y="320" class="d-ntitle">Dec 8: we relax our own rule</text><text x="70" y="335" class="d-nsub">fine when it is handed one job</text></svg><figcaption>Figure 1 We stopped the day we saw a possible violation and switched to other models. Once section 6 was rewritten to allow calling agy as a subagent, we relaxed our rule.</figcaption></figure>

On November 13, 2026 we stopped all of it. Section 6 of Antigravity's additional terms for personal plans read as forbidding running agy from other programs, and a violation could stop more than Antigravity. Claude Code took over the writing and Codex the reviews.

In early December, section 6 was rewritten. The current terms explicitly allow **calling the unmodified agy as a tool or subagent from another harness**, and a violation now stops only Antigravity. So on December 8 we relaxed our own rule too.

| | Until November (old section 6) | From December (new section 6) |
| --- | --- | --- |
| Call `agy -p` from another agent | read as banned | allowed (as a subagent) |
| Wrap it in another interface over ACP | not mentioned | allowed |
| Use agy's OAuth tokens in other tools | banned | banned |
| Use agy as a raw model proxy | not mentioned | banned |
| On a violation | Antigravity and/or Gemini CLI accounts suspended or terminated | only Antigravity suspended; no effect on the Google account; an appeal path |

## How we used agy

In two ways:

- **Writing problems and lessons.** For each math unit, a script called `agy -p "<request>"` and took back the problems it wrote. SymPy checked the answers, and Codex solved them without the key as a review.
- **Making articles' hero images.** Claude Code asked agy, whose image-generation subagent drew them.

For images, `-p` returned before the image subagent finished, so input and output went through stream-json and the call waited for the end.

```bash How we asked for images
jq -cn --arg t "$PROMPT" '{event:"user",message:{content:$t}}' \
  | agy --input-format stream-json --output-format stream-json --mode accept-edits --print ""
```

Both hand agy one job and take back the result. We never changed agy's internals or used its sign-in in another tool.

## November: why we stopped

On November 13 we realized that calling agy through an agent was probably not allowed.

The old section 6 read as forbidding use of Antigravity through software or tools other than Google's, and named suspension or termination of "Antigravity and/or Gemini CLI accounts" as the consequence. The forums also had reports of accounts stopped after wrapping `agy -p` inside another agent.

Wrapping it inside another agent was exactly what we did. The cost of a suspension was high, and we had no way to confirm how the terms would be read. So we switched that same day:

- Writing math problems, steps, key points and item texts: agy → Claude Code (`claude -p`, no tools)
- Reviewing lessons: agy → Codex (`codex exec`)
- Hero images: agy → Codex's image generation (`codex exec --sandbox read-only`)

Codex already did the blind review, so the one thing to watch was that the writer and the reviewer never became the same model.

## December: the terms changed

On November 28 a developer posted that his Google account was disabled while he used Antigravity, and the post spread. Google said the next day that the suspension was not caused by his Antigravity or Gemini use. Even so, a few days later section 6 was rewritten. InfoWorld (December 2) compared it with the terms as of November 28. The terms page itself shows no revision date.

Our use, giving `agy -p` one job and taking the result, is what the new section 6 calls "calling it as a subagent from another harness" and "using the CLI headless". Below we look more closely, based on the terms as we read them on December 8.

## Reading section 6 closely

The document is the "Google Antigravity Additional Terms of Service", sections 1 to 9. The usage limits are in section 6, which has four parts.

**1. The general rule:** do not abuse, harm, interfere with or disrupt the service.

**2. Three bans**

- **(a) Taking credentials out:** using entitlements or credentials issued by Antigravity (such as OAuth tokens) directly in third-party software, tools or services outside the official runtime. For example, reading the token from agy's sign-in and configuring it in another agent's tool to use models on Antigravity's allowance.
- **(b) Modifying and proxying:** modifying or bypassing the Antigravity runtime, or repurposing the harness as a "raw model proxy" for an external agent loop or inference backend.
- **(c) Sharing entitlements:** sharing, pooling or reselling individual entitlements across multiple people.

**3. What is allowed:** running the unmodified harness through its supported interfaces. The examples:

- wrapping it in a third-party interface (for example over the Agent Client Protocol, ACP)
- calling it as a tool or subagent from another harness
- using the Antigravity CLI headless
- extending it with the supported mechanisms: custom agents, MCP servers, skills, rules, hooks, plugins

**4. On a violation:** your Antigravity access may be suspended, with "an appeal path for re-enablement", and it "will have no impact on your broader Google account". Only Antigravity stops; the word termination does not appear.

The key reading: **what is allowed is using agy, the product, as it is; what is banned is taking agy's insides (the model, the entitlement) out and using them some other way.** Whether a person or another agent does the calling is not the question. The question is whether agy is still running as agy.

## What changed from the old terms

We could not check the old text ourselves (the archived copy would not load), so this part relies on the news coverage.

| | Old section 6 (as of Nov 28) | New section 6 |
| --- | --- | --- |
| What a violation stops | Antigravity and/or Gemini CLI accounts (suspended or terminated) | Antigravity access only |
| Google account | not mentioned | explicitly unaffected |
| Appeal | not mentioned | an appeal path for re-enablement |
| Using agy's sign-in in other tools | banned | banned ((a)) |
| Calling it from another agent | not said either way | allowed as a subagent |
| Headless, ACP, extensions | not said either way | listed as allowed |
| Raw model proxy, sharing entitlements | not mentioned | banned ((b), (c)) |

According to the coverage, Google had already lifted a wave of suspensions on March 12, 2026, while keeping third-party tools signed in with Antigravity banned (the example given: signing OpenClaw in with Antigravity OAuth). This revision keeps that ban and, **for the first time, lists what is fine and what is not**.

## Applying it, case by case

| Use | Current terms | Basis |
| --- | --- | --- |
| Claude Code hands `agy -p` one job | allowed | section 6 (subagent, headless) |
| An editor (such as Zed) uses agy over ACP | allowed | section 6 (ACP) |
| Adding MCP servers, skills or hooks to agy | allowed | section 6 (extensions) |
| Running `agy -p` in CI or on a schedule | not stated | headless is allowed; CI is not mentioned |
| Signing another agent's tool in with agy's OAuth | banned | (a) |
| Your own loop sending each inference step to agy | banned | (b) raw model proxy |
| Running a modified agy | banned | (b) modification |
| A family or team sharing one subscription | banned | (c) |
| One person rotating several accounts | not stated | (c) is about sharing across people |
| A company Google Workspace account | outside these terms | preamble: your administrator's terms apply |
| Running agy on your own Gemini API key | setup documented on the plans page | pay as you go, not the personal-plan allowance |

## Other sections that matter

When you call agy automatically, more than section 6 applies.

- **Preamble:** people using Gemini for business, Google Workspace or Google Cloud accounts are bound by their administrator's terms; these additional terms are for individuals. The plans page also says Workspace accounts get no Antigravity plan.
- **Sections 1 and 2:** the Google Terms of Service, these additional terms and the Google Privacy Policy together form one agreement. General rules on suspension and termination live in the Google Terms of Service too.
- **Section 3:** interactions (inputs, outputs, metadata, feedback) are recorded while the service runs. To delete them, ask support by email.
- **Section 4:** what an AI agent does, whether it fits your use, the access to data and systems you grant it, and **judgment and supervision when it is used in production** are all your responsibility. Being allowed to call agy as a subagent does not change who answers for what it did.
- **Section 5:** interactions are used to improve Google's research, products and machine learning, and people may review them; do not submit confidential information. You can opt out in settings, but even with telemetry off they are used to provide the service and keep it safe. When calling agy automatically, keep secrets and code that must not leave out of it.
- **Section 7:** Google gives no warranty for AGY Skills (auxiliary files); supervising them in production is on you.
- **Section 8:** choosing another company's or an open model as the main model adds that model's terms; for Anthropic's models, Anthropic's commercial terms.

## What the terms do not say

- **The revision date:** the page has none; the only way to know it changed is to reread it.
- **The appeal procedure:** "an appeal path" and nothing about how or how long. According to the coverage, a Google moderator wrote on the forum that an appeal restores an account only once, and a repeat violation stays suspended.
- **Where a subagent ends and a proxy begins:** "raw model proxy" is not defined.
- **CI, schedules, or one person's several accounts:** neither is mentioned.
- **Custom endpoints:** the plans page says you can configure Gemini-compatible endpoints, but not how that squares with section 6.

## Where we drew the line

The terms allow "calling it as a subagent" and ban "a raw model proxy", but do not define the boundary. We decided:

<figure class="diagram"><svg viewBox="0 0 400 412" role="img" aria-labelledby="al-t"><title id="al-t">Calling it as a subagent vs. using it as a proxy</title><defs><filter id="al-sh" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000" flood-opacity=".10"/></filter><linearGradient id="al-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.09"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient><marker id="al-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" class="d-arrowhead"/></marker></defs><g class="k-ok"><rect x="40" y="8" width="140" height="22" rx="11" class="d-pill"/></g><text x="110" y="23" class="d-tagtext" text-anchor="middle">ALLOWED</text><g class="k-d"><rect x="220" y="8" width="140" height="22" rx="11" class="d-pill"/></g><text x="290" y="23" class="d-tagtext" text-anchor="middle">BANNED</text><g class="k-n"><rect x="30" y="40" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="110" cy="61" r="13" class="d-badge"/></g><g class="k-n"><g transform="translate(101,52) scale(.75)" class="d-ico"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></g></g><text x="110" y="88" class="d-ntitle" text-anchor="middle">Another agent</text><text x="110" y="102" class="d-nsub" text-anchor="middle">Claude Code and others</text><g class="k-n"><rect x="210" y="40" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="290" cy="61" r="13" class="d-badge"/></g><g class="k-n"><g transform="translate(281,52) scale(.75)" class="d-ico"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></g></g><text x="290" y="88" class="d-ntitle" text-anchor="middle">Another loop</text><text x="290" y="102" class="d-nsub" text-anchor="middle">your own agent</text><path d="M110 112 V150" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1s" repeatCount="indefinite" path="M110 112 V150"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1s" repeatCount="indefinite"/></circle><text x="118" y="135" class="d-nsub">one job</text><path d="M290 112 V150" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="1.5s" repeatCount="indefinite" path="M290 112 V150"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="1.5s" repeatCount="indefinite"/></circle><text x="298" y="135" class="d-nsub">each step</text><g class="k-ok"><rect x="30" y="152" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="110" cy="173" r="13" class="d-badge"/></g><g class="k-ok"><g transform="translate(101,164) scale(.75)" class="d-ico"><path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></g></g><text x="110" y="200" class="d-ntitle" text-anchor="middle">agy</text><text x="110" y="214" class="d-nsub" text-anchor="middle">works it out itself</text><g class="k-d"><rect x="210" y="152" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="290" cy="173" r="13" class="d-badge"/></g><g class="k-d"><g transform="translate(281,164) scale(.75)" class="d-ico"><path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></g></g><text x="290" y="200" class="d-ntitle" text-anchor="middle">agy</text><text x="290" y="214" class="d-nsub" text-anchor="middle">only relays</text><path d="M110 224 V262" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0s" repeatCount="indefinite" path="M110 224 V262"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0s" repeatCount="indefinite"/></circle><text x="118" y="247" class="d-nsub">result</text><path d="M290 224 V262" class="d-path" marker-end="url(#al-a)"/><circle r="3" class="d-dot" opacity="0"><animateMotion dur="1.4s" begin="0.5s" repeatCount="indefinite" path="M290 224 V262"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="1.4s" begin="0.5s" repeatCount="indefinite"/></circle><text x="298" y="247" class="d-nsub">one output</text><g class="k-ok"><rect x="30" y="264" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="110" cy="285" r="13" class="d-badge"/></g><g class="k-ok"><g transform="translate(101,276) scale(.75)" class="d-ico"><path d="M5 12.5l4.5 4.5L19 7"/></g></g><text x="110" y="312" class="d-ntitle" text-anchor="middle">Take the result</text><text x="110" y="326" class="d-nsub" text-anchor="middle">problems, reviews, images</text><g class="k-d"><rect x="210" y="264" width="160" height="70" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="290" cy="285" r="13" class="d-badge"/></g><g class="k-d"><g transform="translate(281,276) scale(.75)" class="d-ico"><path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></g></g><text x="290" y="312" class="d-ntitle" text-anchor="middle">Back to the loop</text><text x="290" y="326" class="d-nsub" text-anchor="middle">a raw model proxy</text><g class="k-d"><rect x="24" y="352" width="352" height="50" rx="11" class="d-node" filter="url(#al-sh)"/><circle cx="48" cy="377" r="14" class="d-badge"/></g><g class="k-d"><g transform="translate(39,368) scale(.75)" class="d-ico"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></g></g><text x="70" y="375" class="d-ntitle">Pull out the OAuth token</text><text x="70" y="390" class="d-nsub">used directly from other tools</text></svg><figcaption>Figure 2 Handing the unmodified agy one job and taking the result it reaches is allowed. A proxy that relays another loop’s every inference step, and using agy’s credentials elsewhere, are banned.</figcaption></figure>

- **Fine:** give the unmodified agy one job (write problems, review, make an image) and take back the result agy reached on its own.
- **Not done:** another agent's loop sending each inference step to agy, or using agy as a "model endpoint" like an OpenAI-compatible API.
- **Not done:** reading the OAuth token from agy's sign-in and calling the API directly from other tools or our own scripts.
- **Not done:** one subscription shared by several people.

When in doubt, ask whether agy is doing a job as agy, or is just a window for inference. If the latter, use a Gemini API key (pay as you go).

The scripts we moved to Claude Code and Codex in November stay as they are. "The terms now allow it" alone is no reason to hurry back.

## What we learned

- Before calling an AI CLI automatically, check what its personal-plan terms say about use from other programs. An API (pay as you go) and a personal plan have different rules.
- When you notice a possible violation, stop first. Having an alternative ready (another model, an API key) makes stopping quick.
- Even when terms loosen, draw and write down your own line where the boundary is vague.
