# Move Your Data to the Desktop App

To copy your expenses, budgets, and settings from the browser app to the Desktop app:

## Step 1: Export from the browser
1. Open the Finance Tracker in your browser (http://localhost:5173)
2. Click the **Settings** icon (gear) in the top bar
3. Scroll to **Data management**
4. Click **Export JSON backup**
5. The file will download to your Downloads folder (e.g. `backup_2026-03-14_11-30.json`)

## Step 2: Open the Desktop app
1. Double-click **Finance Tracker** on your Desktop
2. The app will automatically look for backup files in:
   - Your **Desktop**: `finance-tracker-import.json` or `finance-tracker-backup.json`
   - Your **Downloads** folder: any file named `backup_*.json` (most recent one)

## Step 3: Done
If a backup file is found and the app has no data yet, it will import automatically. You'll see a green banner: "Data imported from your backup file."

**Tip:** If you exported to Downloads, you don't need to move or rename the file — the app will find it.
