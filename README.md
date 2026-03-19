# Phaser Arkanoid 🕹️

A modern, neon-infused clone of the classic arcade game **Arkanoid**, built with **JavaScript** and the **Phaser 3** game engine. 

This project features smooth paddle physics, a progressive level system, power-ups, and a retro CRT-style aesthetic.

## ✨ Features
* **Classic Gameplay:** Break all the bricks to advance to the next level.
* **Dynamic Physics:** Ball trajectory changes based on where it hits the paddle.
* **Power-Ups:** Collect purple capsules to expand your paddle width.
* **Level Scaling:** The ball gets faster as you progress through levels.
* **Retro Visuals:** Custom CSS scanlines and neon glow for that 80s arcade feel.
* **Responsive Input:** Play using `Left`/`Right` arrows and `Space` to launch.

## 🛠️ Built With
* **Phaser 3** - The fast, free, and fun open-source framework for Canvas and WebGL games.
* **Google Fonts (Orbitron)** - For that futuristic typography.
* **Gemini** - This project was developed in collaboration with Google's Gemini AI, which assisted in architecting the game logic, debugging physics engine quirks, and designing the CSS arcade cabinet aesthetic.

## 🚀 How to Run
Since this project uses JavaScript modules and external libraries, it is best viewed through a local server:

1.  **Clone the repo:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/phaser-arkanoid.git](https://github.com/YOUR_USERNAME/phaser-arkanoid.git)
    ```
2.  **Run with Live Server:**
    * If using VS Code, right-click `index.html` and select **"Open with Live Server"**.
    * Or use Python: `python -m http.server 8000` and visit `localhost:8000`.

## 📂 Project Structure
* `index.html` - The entry point and library loader.
* `style.css` - Custom "Arcade Cabinet" styling and neon effects.
* `game.js` - The core game engine logic, physics, and state management.

---
*Created as a coding experiment in 2026.*