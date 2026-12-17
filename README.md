# Elevator JS

A **three-floor elevator simulator** built with HTML, CSS, and vanilla JavaScript. Choose a destination and watch the sliding doors close, the cabin move, and the display update as the elevator passes each floor.

The simulator turns a [control flowchart](img/algoritme.svg) into an interactive model. On a trip from floor 0 to floor 2, the display changes to **Planta 1** halfway up. The cabin keeps moving until it reaches floor 2.

<br>

<p align="left">
  <img alt="HTML5" width="50" height="50" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" />&nbsp;&nbsp;
  <img alt="CSS3" width="50" height="50" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" />&nbsp;&nbsp;
  <img alt="JavaScript" width="50" height="50" src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" />
</p>

![Floors](https://img.shields.io/badge/Floors-3-2563EB?style=flat-square)
![Sensors](https://img.shields.io/badge/Limit_switches-FC0%20%C2%B7%20FC1%20%C2%B7%20FC2-0081A5?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencies-None-475569?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- Select any of three floors from the side panel.
- Open or close the two sliding doors manually while parked.
- Follow the last floor detected on the display and the current action below the shaft.
- Watch the doors open automatically at the destination.
- Prevent conflicting commands by locking the controls during each trip.

## Requirements

A modern web browser is enough. The simulator runs locally without a build step, package manager, or web server.

## Installation

Download and extract the [repository ZIP](https://github.com/marc1fino/elevator-js/archive/HEAD.zip), or clone it with Git.

```bash
git clone https://github.com/marc1fino/elevator-js.git
cd elevator-js
```

Open [`index.html`](index.html) from the downloaded folder in your browser. Keep the files together so the page can load its stylesheet and script.

## Usage

The elevator starts at floor 0 with its doors closed. The interface uses Spanish labels.

| Control | Action |
| --- | --- |
| **Planta 2**, **Planta 1**, **Planta 0** | Travel to the selected floor. Selecting the current floor opens the doors. |
| **Abrir puertas** | Open the doors while parked. |
| **Cerrar puertas** | Close the doors while parked. |

### Try a round trip

1. Click **Abrir puertas**, then **Planta 2**. The doors close before the cabin moves.
2. Watch the display change from **Planta 0** to **Planta 1** while the status still reads **Subiendo...**.
3. At floor 2, wait for the doors to open and the status to show **Parado. FC2 activado.**
4. Click **Planta 0**. The display follows the reverse sequence as the cabin descends.

## How It Works

### Floor detection

Each floor has a simulated limit switch, called a *final de carrera* (FC) in Spanish. The controller measures the cabin's height from the bottom of the shaft.

| Floor | Switch | Cabin height above the base |
| ---: | :---: | ---: |
| 2 | FC2 | 290 px |
| 1 | FC1 | 145 px |
| 0 | FC0 | 0 px |

On each animation frame, the controller compares the previous and current positions. A move from 144 px to 146 px crosses FC1 even though neither frame lands exactly on 145 px. The display keeps the last detected floor between switches.

### Travel and doors

`viajar()` locks the controls, closes the doors, and waits one second. It then selects a direction and uses `requestAnimationFrame()` to move the cabin according to elapsed time. The final step stops exactly at the target height. `terminarViaje()` opens the doors and unlocks the controls after the opening animation.

### Control flowchart

The original diagram is in Catalan. It includes a startup routine that lowers the cabin to FC0 if no switch is active. The current simulator always starts at FC0, so that recovery path is still pending.

## Configuration

The movement settings are near the top of [`script.js`](script.js).

| Setting | Default | Purpose |
| --- | --- | --- |
| `alturas` | `[0, 145, 290]` | Floor positions in pixels |
| `velocidad` | `75` | Travel speed in pixels per second |
| `tiempoPuertas` | `1000` | Wait time in milliseconds for each door animation |

To slow down the trip, change `velocidad` to `50` and reload the page. A trip from floor 0 to floor 2 will then take 5.8 seconds of movement, plus two seconds for the doors.

## Project Structure

```text
elevator-js/
├── img/
│   ├── algoritme.svg     # Original control flowchart
│   └── favicon.png       # Browser tab icon
├── index.html            # Shaft, cabin, controls and display
├── script.js             # Travel logic and sensor detection
├── style.css             # Layout, materials and door animations
├── README.md
└── LICENSE
```

## Technology Stack

- **HTML5** defines the cabin and stores each destination in a `data-planta` attribute.
- **CSS** draws the shaft and cabin with gradients and animates each door with `translateX()`.
- **JavaScript** handles button clicks, tracks position, and updates the display.

## Troubleshooting

### The buttons are temporarily unavailable

The controls stay locked from the start of closing until the doors finish opening. Wait for **Parado** before selecting the next destination. The simulator handles one request at a time.

### The cabin stops between floor markings

If you changed `alturas`, update the spacing of the repeating gradient in `.marco` in [`style.css`](style.css). The default spacing is 145 px.

### The cabin starts moving before the doors close

Keep `tiempoPuertas` in sync with the CSS transition on `.puerta`. A duration of `1.5s` requires a wait of `1500` milliseconds.

## Roadmap

- [ ] Implement the startup recovery path shown in the flowchart.
- [ ] Add a light for each switch so its activation is visible independently of the floor display.
- [ ] Queue destination requests during a trip.

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Marc Pérez Carrasco.
