# Web search demo

A web search that shows the content of each result on the page. It uses the [Exa](https://exa.ai) API.

## Setup

1. Run `cp .env.example .env` and add your Exa API key after `EXA_KEY=` in `.env`
2. Run `npm install`
3. Run `npm run dev` and open http://localhost:4000

## Scripts

| Command             | Purpose                      |
| ------------------- | ---------------------------- |
| `npm run dev`       | Start the development server |
| `npm run build`     | Create a production build    |
| `npm start`         | Serve the production build   |
| `npm run typecheck` | Check types                  |
| `npm run lint`      | Run Oxlint                   |
| `npm run format`    | Format with Oxfmt            |
| `npm test`          | Run the unit tests           |
