
# Property Insights Mock App

A colourful Next.js app that looks and feels like the CoreLogic version, but uses mock data so it runs with no keys.

## Quick start
1. Install Node.js LTS from https://nodejs.org
2. Open a terminal in this folder and run:
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev
   ```
3. Open http://localhost:3000
4. Try typing "Bondi" or "Manly" or the address "12 Example St" in the search.

## Switching to real CoreLogic later
Set MOCK_DATA=false and provide real credentials in .env.local, then update the endpoint paths as per your licence.
