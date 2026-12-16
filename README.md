# Jagrupee: Free treatment should stay free

**Clickable prototype** · JITHON 2027 · PS-05 Inclusive FinTech and HealthTech · Team ₹akshak

Jagrupee helps families stop hospitals from charging patients for free Ayushman Bharat (PM-JAY) treatment, and checks any hospital bill against government rates.

> This is a design prototype for our PPT. It uses **sample data** and has **no backend or AI yet**. The real app will be built fresh during the hackathon.

## The 4 features

| Feature | What it does |
|---|---|
| **Bill Check** | Take a photo of a hospital bill. Every charge is marked *Not allowed*, *Too high* or *OK*. |
| **Treatment** | Ask "Is my treatment free?" by typing or voice. Shows ₹0 and nearby hospitals with a trust score. |
| **₹0 Meter** | Log every money demand in the hospital. Shows "You should pay ₹0". Opens a **Rights Screen** to show staff. |
| **Complaint** | Writes the complaint for you (English / मराठी) and shows where to send it (14555, CGRMS). |

Also: English / मराठी switch, read aloud, light / dark theme. Works on phone and laptop.

## Live demo

**https://shubhtrek.github.io/jagrupee-prototype/**

## Run it on your computer

Plain HTML, CSS and JavaScript. No build step and no `npm install`.

### Step 1: Get the code

With Git:

```
git clone https://github.com/shubhtrek/jagrupee-prototype.git
cd jagrupee-prototype
```

Without Git: on this page click **Code → Download ZIP**, then unzip it.

### Step 2: Open it (pick one way)

**Way A: double-click (easiest)**

Open the folder and double-click `index.html`. It opens in your browser.

**Way B: local server with Python (recommended, works like the real site)**

1. Check Python is installed: `python --version` (on Mac/Linux use `python3`)
2. Inside the project folder, run:
   ```
   python -m http.server 8765
   ```
3. Open **http://localhost:8765** in Chrome or Edge.
4. To stop the server, press **Ctrl + C** in the terminal.

**Way C: VS Code**

1. Open the folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

### Step 3 (optional): Open it on your phone

1. Keep the server from Way B running on your laptop.
2. Connect the phone to the **same Wi-Fi**.
3. Find the laptop's IP address: run `ipconfig` (Windows) or `ifconfig` (Mac/Linux) and look for the IPv4 address, e.g. `192.168.1.5`.
4. On the phone, open `http://192.168.1.5:8765`.
5. If it doesn't load, allow Python through the Windows Firewall when asked.

### Try this demo flow

1. **Bill Check** → tap **Use a sample bill** → pick **70 or above** → **Check bill**
2. **Treatment** → type `eye surgery` → pick age → **Check** → **Show Rights Screen**
3. **₹0 Meter** → **Log a money demand** → enter an amount → **Save**
4. **Complaint** → change the name → **Copy complaint**

Use the top bar for **EN / मराठी**, the 🌙 button for **dark mode**, and 🔊 to **listen**.

## Files

| File | What it has |
|---|---|
| `index.html` | The page shell |
| `style.css` | Design: colours, light/dark theme, layout |
| `app.js` | Screens, nav bar, buttons, voice |
| `data.js` | Text (English + मराठी) and sample bill/hospital data |

## Notes

- All data is **sample data** for the demo. Hospital names are made up.
- Voice (Listen / Speak) depends on the browser. It works best in **Chrome** or **Edge**.
- ₹0 Meter entries are saved only in your own browser (localStorage).
