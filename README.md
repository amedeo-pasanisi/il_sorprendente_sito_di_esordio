# Il sorprendente sito di esordio

Personal website. I really like [the dogs](https://icani.band).

## Stack

| Layer     | Technology                                                                                   |
| --------- | -------------------------------------------------------------------------------------------- |
| UI        | [React](https://react.dev/) 18, [React Router](https://reactrouter.com/)                    |
| 3D        | [Three.js](https://threejs.org/) via [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) and [drei](https://github.com/pmndrs/drei) |
| Physics   | [Rapier](https://rapier.rs/) via [@react-three/rapier](https://github.com/pmndrs/react-three-rapier) |
| Debug UI  | [Leva](https://github.com/pmndrs/leva)                                                       |
| Dev tools   | [Vite](https://vitejs.dev/), [ESLint](https://eslint.org/)                                   |

## Requirements

- [Node.js](https://nodejs.org/) 18 or later
- A browser with WebGL support

## Installation

```bash
git clone https://github.com/amedeo-pasanisi/il_sorprendente_sito_di_esordio.git
cd il_sorprendente_sito_di_esordio
npm install
```

## Usage

Start the development server

```bash
npm run dev
```

### Debug mode

Append `#debug` to the URL to show the Leva panel with physics and material controls:

```
http://localhost:5173/#debug
```

### Other commands

| Command           | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm run build`   | Builds for production into the `dist` folder     |
| `npm run preview` | Serves the production build locally              |
| `npm run lint`    | Runs ESLint on `src` (zero warnings allowed)     |

## Project structure

```
src/
├── App.jsx              # Router, 3D Canvas and Leva panel
├── Experience.jsx       # Scene: lights, environment, physics and components
├── Home.jsx             # HTML content overlaid on the scene
├── Footer.jsx           # Signature and social links
├── Navbar.jsx           # Links to other projects (currently not mounted)
├── components/
│   ├── Blob.jsx         # Glass sphere with transmission material
│   ├── Globe.jsx        # Globe with diffuse and specular textures
│   ├── Pointer.jsx      # Collider that follows the cursor
│   └── Title.jsx        # 3D title
└── hooks/
    └── useRandomMovement.js   # Random wandering of rigid bodies
public/                  # Textures, font and icons
```

## Author

[Amedeo Pasanisi](https://github.com/amedeo-pasanisi) · [LinkedIn](https://www.linkedin.com/in/amedeopasanisi)
