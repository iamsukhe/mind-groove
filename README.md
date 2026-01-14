# Mind Groove – Web3 Metaverse for Autistic Children

Mind Groove is an **inclusive Web3-enabled Metaverse platform** designed to support autistic children aged **4–11**.  
It combines **3D virtual worlds, educational mini-games, routine reminders, avatar customization, and accessible sensory controls** to create a safe and engaging learning environment.

Built using **React, React Three Fiber, Firebase, and Howler.js**, the platform runs directly in the browser across desktops and tablets.

---

## 🖥️ System Requirements

Before setting up the project, ensure you have the following installed:

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher (comes with Node.js)
- **Yarn**: v1.22+ (optional alternative to npm)

Check your Node.js, yarn and npm versions:

```bash
node -v
npm -v
yarn -v
```

# ✨ Features

- 🎮 **Interactive 3D World** – Explore rooms (Game Room, School, Store, Ice Cream Shop, Garbage Zone, and Home).
- 👦 **Customizable Avatars** – Clothes, accessories, and pets.
- 📚 **Educational Games** – Math, English, Science, and General Knowledge aligned with Key Stage 1 & 2.
- 🤖 **NPC Assistant (Jack)** – Offers help, FAQs, and emotional check-ins.
- ⏰ **Routine Builder** – Helps children manage daily routines (Morning, Evening, Night).
- 🌦️ **Sensory Settings** – Day/Night mode, rain, calming background music, and sound control.
- 🗑️ **Environmental Awareness** – Recycling and garbage sorting mini-games.
- 💰 **Coins & Rewards** – Earn coins by completing tasks and spend them in the Store.
- 📱 **Adaptive Controls** – Supports keyboard, mouse, touch, and joystick inputs.

---

# 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **3D Engine**: Three.js, React Three Fiber, Drei
- **Physics**: React-Three-Cannon
- **Backend & Database**: Firebase
- **Audio**: Howler.js
- **UI**: TailwindCSS, Styled-Components
- **Charts**: Chart.js, react-chartjs-2
- **Testing**: Jest, Puppeteer

---

# 📂 Project Structure

```bash
neuroverse-frontend/
│── public/                # Static assets (audio, images, 3D models)
│── src/
│   ├── components/        # React components (World, Games, NPC, Store, etc.)
│   ├── games/             # Mini-games (Math, IceCream, NoteGame, etc.)
│   ├── Models/            # Firebase user models
│   ├── App.jsx            # Main app logic
│   └── main.jsx           # React DOM entry
│── package.json           # Dependencies & scripts
│── .env.example           # Example environment variables
│── tailwind.config.js     # TailwindCSS configuration
│── vite.config.js         # Vite bundler configuration
└── README.md              # Project documentation
```

## Install dependencies

### Using npm:

```bash
npm install
```

### Using yarn:

```bash
yarn install
```

---

## ⚙️ Environment Setup

Create a `.env` file in the root directory and add your Firebase config:

```
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
VITE_FIREBASE_MEASUREMENT_ID=YOUR_MEASUREMENT_ID
```

⚠️ **Never commit your real `.env` file**. Use `.env.example` for sharing.

# 🎮 Running the Project

Start the development server:

### With npm:

```bash
npm run dev
```

### With yarn:

```bash
yarn dev
```

# 📦 Build for Production

### With npm:

```bash
npm run build
npm run preview
```

### With yarn:

```bash
yarn build
yarn preview
```

### 🔑 Test Accounts

To log in and test the platform, you can use the following predefined user IDs:

- **sukhvinder_singh**
- **katerina_bourazeri**

⚠️ These accounts are for **evaluation and demo purposes only**.

They come with example data (coins, avatar, and routines) to showcase the platform’s features.

## 🎨 Game Controls

- **Keyboard**:
  - `WASD` or `Arrow Keys` → Move avatar
  - `E` → Interact (pick up items, enter car, etc.)
- **Mouse** → Camera movement
- **Touch** → On-screen joystick
- **Gamepad/Joystick** → Supported
