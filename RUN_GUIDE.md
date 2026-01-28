# How to Run ScanQR Locally

This project is a static web application. You don't need a complex backend to run it, but using a local server is recommended to ensure all features (like the webcam scanner) work correctly due to browser security policies.

## Option 1: Using "Live Server" (Recommended for VS Code)
If you are using Visual Studio Code:
1. Install the **Live Server** extension.
2. Right-click on `index.html` in the file explorer.
3. Select **"Open with Live Server"**.

## Option 2: Using Python (Quickest)
If you have Python installed, run this command in your terminal inside the project directory:
```powershell
python -m http.server 8000
```
Then open your browser and go to `http://localhost:8000`.

## Option 3: Using Node.js (npx)
If you have Node.js installed, run:
```powershell
npx serve .
```
Then open your browser and go to the URL provided (usually `http://localhost:3000`).

## Important Notes:
- **Webcam access**: Most browsers require a "secure context" (HTTPS or localhost) to allow access to the camera. If you just double-click `index.html` as a file, the webcam scanner might not work.
- **Admin Dashboard**: The admin dashboard is located at `admin/dashboard.html`. It uses your browser's LocalStorage to save articles, so they will persist even after you refresh the page.
