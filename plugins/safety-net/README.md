# Safety Net

Change your app without quietly breaking it.

A free testing tool for apps built with AI tools such as Lovable, Bolt or Cursor, or built any other way. AI builders are quick to change things, and sometimes a change in one place breaks something somewhere else that used to work. Safety Net does two jobs:

1. **A test plan for your app.** It reads your project and writes down what to test, why it matters, and how often: for example, "a member books a class and the places left drop by one, before every publish". Most tests are automatic: your builder writes them once, and runs them before each change. They use stand-ins for your database and outside services, so they never touch your live app or its data. A few are hand checks for what code can't check, such as whether an email actually arrives.
2. **A check before each change.** You tell it what you're about to change. It says how risky the change is, which tests to run (the ones that matter for this change, not all of them, unless it can't be sure), what new tests the change needs, and how to undo it if something breaks.

It doesn't change your app: it writes prompts that you paste into your builder. You don't need to know how to code, and it's free. It runs in your own AI tool, so it uses that tool's normal allowance.

## What you need

- **An app you've already built**, or started building. Safety Net reads your app's project, so it comes after building, not before.
- **An AI tool to run it in:** usually the builder you made your app with, such as Lovable, Bolt, Cursor or any other builder with a chat. Claude and Claude Code work too. How to use each one is below.

## How to use it

**Checking a change?** Use the same steps as the first time, and add your change under the instructions.

You don't need to install anything. You copy one page of instructions and paste it into one of the tools below.

**What you paste, all in one message:**

1. **The instructions.** Always. It's a page of plain text: each tool's section below has the link to it.
2. **The first time only: your Build Brief, if you have one.** That's the brief the free [Build Brief](https://github.com/discovery-to-delivery-katmoo/build-brief) tool wrote for you. Paste it under the instructions. No Build Brief? Skip this; Safety Net will ask you **one** question instead: whether it has picked the right main tasks.
3. **Every time after that: the change you're about to make.** One or two sentences in your own words, under the instructions, such as "I'm adding a 10-class pass that members can buy."

There's nothing to upload, except in the Claude chat (see its section).

Safety Net only reads your project. In Lovable, Bolt and Cursor it runs in a mode that only reads or chats; if it finds itself in a mode that could change your app, it stops and asks you to switch.

Jump to your tool: [Lovable](#lovable), [Bolt](#bolt), [Cursor](#cursor), [Any other builder](#any-other-builder), [Claude chat](#claude-chat-claudeai), [Claude Code](#claude-code).

### Lovable

1. Open your project in Lovable.
2. Switch the chat to **Chat** mode. Click the mode picker next to the message box and choose **Chat** ("Ask anything, explore ideas"). Not Build, and not Plan.
3. Open the [Lovable instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/safety-net/main/start/lovable.md). A page of plain text opens.
4. Copy all of it: press **Ctrl+A**, then **Ctrl+C** (on a Mac, **Cmd+A**, then **Cmd+C**).
5. Go back to Lovable, click in the message box, paste (**Ctrl+V** or **Cmd+V**), then, if you have one, add your Build Brief (first time) or your change (every time after) underneath, and press **Enter**.

Lovable writes and runs automatic tests itself when you ask, so the test prompts work there as they are.

### Bolt

1. Open your project in Bolt.
2. Click **Plan** next to the message box so it turns blue. In older versions of Bolt this is called **Discussion** mode. It can't change your code.
3. Open the [Bolt instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/safety-net/main/start/bolt.md) and copy all of it (**Ctrl+A**, then **Ctrl+C**; on a Mac, **Cmd+A**, then **Cmd+C**).
4. Paste it into Bolt's message box, then, if you have one, add your Build Brief (first time) or your change (every time after) underneath, and press **Enter**.

### Cursor

1. Open your project in Cursor.
2. Start a new chat (**Ctrl+I**, or **Cmd+I** on a Mac).
3. Before you type anything, click the mode menu in the message box (it usually says **Agent**) and choose **Ask**. Do this in a new chat rather than switching halfway through one, because Cursor doesn't always pick up a change of mode mid-chat.
4. Open the [Cursor instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/safety-net/main/start/cursor.md), copy all of it, paste it into the chat, then, if you have one, add your Build Brief (first time) or your change (every time after) underneath, and press **Enter**.

### Any other builder

Most AI app builders, such as Replit, v0, Windsurf or Base44, have a chat that can see your project. You can run Safety Net there.

1. Open your project in your builder.
2. If its chat has a mode that only plans, asks or discusses, switch to it. If you can't find one, carry on: Safety Net tells the builder not to change anything, and to stop and ask you if it could.
3. Open the [instructions](https://raw.githubusercontent.com/discovery-to-delivery-katmoo/safety-net/main/start/other.md). A page of plain text opens. Copy all of it, paste it into your builder's chat, then, if you have one, add your Build Brief (first time) or your change (every time after) underneath, and press **Enter**.

These builders haven't been tested. After you press **Enter**, it should start by naming your app's screens or parts. If it says it can't see your files, or names things your app doesn't have, use the Claude chat instead.

### Claude chat (claude.ai)

Use this only if your builder has no chat that can see your project, or a developer built your app. The Claude chat can't see inside your builder, so you first give it your project, from GitHub or as a zip file. Follow the [step-by-step guide for the Claude chat](https://github.com/discovery-to-delivery-katmoo/safety-net/blob/main/docs/claude-chat.md).

### Claude Code

Claude Code is Anthropic's tool for building apps in code. It's separate from the Claude chat. If you use it, type each line into it and press **Enter** after each one:

```
/plugin marketplace add discovery-to-delivery-katmoo/safety-net
```

```
/plugin install safety-net@safety-net
```

```
/safety-net:run
```

To check a change, type `/safety-net:run` followed by the change, for example `/safety-net:run I'm adding a 10-class pass`. Paste the prompts it gives you into a new, normal Claude Code chat.

### What happens next

**The first time (the plan):**

1. It reads your app, groups it into areas such as "Booking a class" or "Payments", and marks the risky ones: anything to do with signing in, who can see what, money, deleting data or messages to people.
2. You get the test plan: each test says what it checks, why, whether it's automatic or a hand check, and when to run it.
3. **Save the plan:** switch your tool back to its normal editing mode (in Lovable, choose **Build**; in Bolt, switch **Plan** off; in Cursor, choose **Agent**) and paste the "Save the plan" prompt. It saves the plan as a file called TEST-PLAN.md in your project. Then add the one line it gives you to the instructions your builder reads before every change: in Lovable, **Knowledge** in your project settings; in Bolt, the project's knowledge or custom instructions; in Cursor, **Rules**.
4. **Write the tests:** paste the test prompts one at a time, riskiest first. Your builder writes the tests and runs them. If one fails, it has found a problem before your users did. Paste the failure back into your builder and ask it to fix it.
5. The last line says "Plan complete (9 of 9 parts)". If you don't see it, type **continue**.

**Before each change after that (the change check):**

1. It says whether the change is small, normal or risky, and why, and which tests to run before and after. Small changes need no tests up front, just a look. For a risky change, Safety Net looks at what else depends on it, and asks for every test only when it can't be sure, saying why.
2. **Note your version first,** so you can go back if something breaks. In Lovable and Bolt, open the version history and note the latest version; in Cursor, ask it to commit your work. Going back undoes the code, but it doesn't undo changes to your data or your database. When a change touches those, Safety Net tells you what to ask your builder first, such as saving a copy of the data.
3. Switch your tool back to its normal mode (in Lovable, choose **Build**; in Bolt, switch **Plan** off; in Cursor, choose **Agent**) and paste the prompt it gave you, with your change. After the change, your builder lists the files it touched. If it touched more than you asked for, it also runs the tests for those parts.
4. The last line says "Check complete (7 of 7 parts)". If you don't see it, type **continue**.

If there's no TEST-PLAN.md in your project yet, Safety Net writes the plan first, then checks your change.

## How often to test

The plan gives every test a timing:

- **Every change to that area:** the automatic tests for the part of the app you're changing.
- **Before every publish:** a short core set that checks your main tasks from start to end, such as signing in, booking and paying.
- **Weekly, on the live app:** a few hand checks with your own test account, because automatic tests don't use your live app or its data. On the live app you never complete a payment: you go as far as the payment page and stop.
- **Monthly, on the live app:** things that happen monthly or less, such as reports, renewals or expiry dates.

Put a weekly and a monthly reminder in your calendar, so the hand checks happen.

## What it doesn't do

- It doesn't prove your app works. Tests make problems less likely and catch them sooner.
- It doesn't run anything, open your live app, sign in, or contact anything outside your project. Your builder runs the tests when you paste the prompts.
- It never tests with real money or real people: tests use test accounts and your payment provider's test mode.
- It doesn't check security. For that, use [Open Door Check](https://github.com/discovery-to-delivery-katmoo/open-door-check).
- It doesn't check how easy your app is to use. For that, use [UX Check](https://github.com/discovery-to-delivery-katmoo/ux-check).

## Works with the other checks

[Safety Net](https://github.com/discovery-to-delivery-katmoo/safety-net) checks that changes don't break what already works. [UX Check](https://github.com/discovery-to-delivery-katmoo/ux-check) checks that people can understand and use your app. [Open Door Check](https://github.com/discovery-to-delivery-katmoo/open-door-check) checks who can get into your app and its data. All three only read your project.

## Part of Discovery to Delivery

Safety Net is one of a set of free tools for building a product, from first idea to release. See them all at [kathrynmoore.eu](https://www.kathrynmoore.eu/#products).

If it saved you time or trouble, you can support future tools through [GitHub Sponsors](https://github.com/sponsors/katmoo-works).

## Privacy

Safety Net doesn't collect, store or send anything. It runs inside the AI tool you already use, which reads your project, so that tool's own privacy terms apply. The plan stays in your project, and you choose whether to save it. Tests use test accounts, never real people's details.

## About

Made by Kat Moore. Version 0.1.0, November 2026. See [CHANGELOG.md](https://github.com/discovery-to-delivery-katmoo/safety-net/blob/main/CHANGELOG.md) for what changed.

You can use it for free on your own apps, and on apps you build or fix for clients, including as part of paid work. You can share and adapt it, with credit. What you can't do is sell it, or sell test plans made with it as your own product or service. Licence: [CC BY-NC 4.0](https://github.com/discovery-to-delivery-katmoo/safety-net/blob/main/LICENSE), with this added permission from Kat Moore.
