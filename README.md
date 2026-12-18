# Not Pro Chess

Not Pro Chess is a Vite + React + TypeScript chess application. The repository originally contained only an empty Java entry point; the current implementation is a browser app with legal local chess, Stockfish computer play, and real-time multiplayer.

## Run locally

Requirements: Node.js 20 or newer and npm.

Optional: copy `.env.example` to `.env` to customize the backend host, port, or allowed browser origins. For a built frontend served separately from the API, set `VITE_SOCKET_URL` to the multiplayer server origin before building; during `npm run dev`, the Vite proxy is used by default.

Install dependencies once:

```text
npm install
```

Start the multiplayer backend in one terminal:

```text
npm run server
```

Start the frontend in a second terminal:

```text
npm run dev
```

Open the localhost URL printed by Vite. To preview a production build, keep the backend running on port `3001`:

```text
npm run build
npm run preview
```

Run the TypeScript and chess/engine-client tests with:

```text
npm test
```

## Available now

- Local two-player games on one device.
- Stockfish 19 lite-single WebAssembly opponent, with six strength presets, White/Black selection, and adjustable search time.
- Real-time online matchmaking and private challenge rooms, with server-authoritative move validation, resign/draw handling, and session-token reconnection.
- Legal-move validation, click-to-move and drag-and-drop, castling, en passant, promotion choices, check/checkmate/stalemate/draw detection, move notation, move history, captured pieces, undo, resignation, and local draw offers.
- Responsive dark-and-gold interface.

Stockfish loads on demand in a browser Web Worker. Vite serves its JavaScript and WASM assets during development and includes both files and the GPL-3.0 license in production output. An engine-load failure is reported in the game panel; no bot moves are fabricated. Vite proxies `/socket.io` to the backend on port `3001`.

Online rooms and tokens are held in server memory and `sessionStorage` respectively. Restarting the backend clears active games; persistent storage and user accounts are not implemented yet.

## Not implemented yet

Accounts, PostgreSQL persistence, ratings/leaderboards, persistent profiles and history, puzzles/lessons, tournaments, synchronized clocks, and Stockfish game analysis/PGN import-export are not implemented yet. No database or external service is required for the current features.

See `THIRD-PARTY-NOTICES.md` for the Stockfish.js license notice.