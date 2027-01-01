# ICT SMC Intelligent Trader — Web Preview 0.1.0

A responsive, installable PWA interface for the planned ICT + SMC MT5 trading system.

## What is implemented
- Dark responsive dashboard and navigation.
- Four configured instruments and requested default lot sizes.
- Local lot-size preferences (browser storage only).
- Risk-control and strategy-pipeline screens.
- Safe-preview messaging: no fabricated live prices, signals, account figures or trade results.
- PWA manifest and service worker for install/offline shell support.

## Important: automatic trading is not connected
This is the first web-app interface milestone, not a live trading system. The automatic-trading button is intentionally disabled. A browser cannot directly execute a native MQL5 Expert Advisor. Live automation requires a separate MT5 Expert Advisor running in an authorised MT5 terminal on Windows/VPS and a secure authenticated bridge/API.

Do not enter broker passwords into this web app. Do not treat this preview as a source of trading signals.

## Run locally
Open `index.html` in a modern browser. For service-worker/PWA testing, serve this folder over HTTPS or localhost.

## Deploy from a phone using GitHub
1. Create a GitHub repository.
2. Upload the files in this folder to the repository root.
3. In repository Settings, open Pages.
4. Select Deploy from a branch, choose `main` and `/ (root)`, then Save.
5. Open the published HTTPS URL on Android. Use the browser menu and choose Add to Home screen / Install app if offered.

## Next engineering milestone
Implement the MQL5 EA and secure bridge. Required server-side controls include authenticated device pairing, TLS, request signing, replay protection, account/symbol allowlists, risk validation on the MT5 side, audit logs, and a hard kill switch. The MT5 EA must remain the final authority for every order and independently enforce all risk limits.
