# Information Security Lab

Coursework site for Information Security (CS 30) at Kathmandu University, by Ishan Kc. It holds
the lab reports for the course, and every report comes with a tool that runs the cipher in the
browser.

## Labs

| Lab | Experiment | What it does |
| --- | --- | --- |
| 01 | ASCII Caesar Cipher | Shifts each character along the ASCII table with an integer key. Whitespace is removed first. |
| 02 | Rail Fence Cipher | Splits the message across two rails in a zigzag and reads the rails in order. Spaces are kept. |

Each report follows the same eight sections: Aim, Introduction, Objectives, Required Tools, Theory,
Algorithm, Sample Input and Output, and Conclusion. The sample section contains the live tool.

## Running it

You need Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check the project before submitting:

```bash
npm run lint
npm run test
npm run build
```

`npm run test` runs the Vitest suite for the cipher functions in `src/lib/ciphers/`.

## Project layout

```text
src/
  app/                  pages, layout and global styles
  components/           nav, cards, report layout and demos
  data/                 site details and all report content
  lib/ciphers/          cipher functions and their tests
```

All report text lives in `src/data/experiments.ts`. The student name, course, section and
university are set in `src/data/site.ts`, so they only need changing in one place.

## Adding a lab

Add one object to the `experiments` array in `src/data/experiments.ts`. Give it the next
`labNumber`, a unique `slug`, and set `demo` to `caesar` or `railFence` to reuse a tool that already
exists. The home page, the experiment count, the report route and the contents rail all read from
that array.

If the lab needs a new tool, add a component under `src/components/demos/`, add its name to the
`demo` type in `src/data/experiments.ts`, and select it in the `experiment.demo` branch in
`src/app/experiments/[slug]/page.tsx`. New cipher logic belongs in `src/lib/ciphers/` with tests in
`ciphers.test.ts`.

## Built with

Next.js 16 with the App Router, TypeScript, Tailwind CSS 4 and Vitest. The ciphers are plain
functions and everything runs in the browser; there is no backend or database.
