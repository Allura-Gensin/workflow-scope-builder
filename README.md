# Workflow Scope Builder

A small browser app that turns a vague workflow idea into a clear, copyable
project brief.

The visitor answers five plain-language questions:

1. What starts the work?
2. What should happen next?
3. Where should the work happen?
4. What kind of information is involved?
5. Who reviews the result?

The app then recommends a sensible starting path: a workflow plan, a small
workflow build, a connector test, a small web tool, or a careful scope review.

## What it demonstrates

- A responsive React interface for desktop and mobile.
- Clear branching from buyer answers to a bounded service recommendation.
- A copyable brief created entirely in the browser.
- Plain-language privacy and approval boundaries.
- Server-rendered output checks for the key buyer-facing claims.

## Privacy boundary

The app has no database, analytics, sign-up, or form submission. Answers stay
in the current browser page and are not stored or sent anywhere. Visitors are
asked to use made-up examples and keep private customer information out.

The linked GitHub request template is separate from the app. Opening it starts
a scope conversation; it is not an order, payment, or permission to access a
system.

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Then open the local address shown in the terminal.

## Verify

```bash
npm test
```

The test command builds the app and checks the rendered title, core copy,
privacy boundary, request path, and removal of starter content.

## Scope a similar build

Use the structured request template:

https://github.com/Allura-Gensin/workflow-scope-builder/issues/new?template=scope-request.yml

Do not include passwords, customer records, personal information, or private
business details.

## Status

This is Allure Labs owned demonstration work, not client work and not a claim
about production results.

Licensed under the MIT License.
