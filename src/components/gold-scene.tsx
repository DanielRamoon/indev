"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  CanvasTexture,
  SRGBColorSpace,
  Sprite,
  SpriteMaterial,
  type Group,
} from "three";

type ScrollRef = { current: number };

const SNIPPETS = [
  "const inDev = {}",
  "await fetch(api)",
  "return <View />",
  "export default",
  "function build() {",
  "if (ready) {",
  "=> response",
  "import { db }",
  "type Solution",
  "useEffect(() =>",
  "async function",
  "git commit -m",
  "{ status: ok }",
  "</section>",
  "npm run dev",
  "SELECT id FROM",
  "class Service",
  "const data = []",
];

const EDITOR = [
  "const inDev = createApp()",
  "export async function build() {",
  "  const idea = await listen()",
  "  const plan = design(idea)",
  "  const app = code(plan)",
  "  return ship(app)",
  "}",
  "",
  "type Solution = {",
  "  web: true,",
  "  mobile: true,",
  "}",
];

type Chip = {
  sprite: Sprite;
  seed: number;
  speed: number;
  spreadX: number;
  spreadY: number;
};

function CodeLaptop({ scroll }: { scroll: ScrollRef }) {
  const laptop = useRef<Group>(null);
  const screenGroup = useRef<Group>(null);
  const chips = useRef<Chip[]>([]);
  const screen = useMemo(() => createScreen(), []);
  const keyboard = useMemo(() => createKeyboard(), []);

  useEffect(() => {
    const group = screenGroup.current;
    if (!group) return;

    const created = SNIPPETS.map((text, index) => {
      const texture = createSnippetTexture(text);
      const material = new SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        opacity: 0,
      });
      const sprite = new Sprite(material);
      const width = Math.min(1.7, 0.55 + text.length * 0.045);
      sprite.scale.set(width, 0.28, 1);
      sprite.frustumCulled = false;
      sprite.renderOrder = 2;
      group.add(sprite);

      return {
        sprite,
        seed: index * 0.37,
        speed: 0.72 + (index % 5) * 0.08,
        spreadX: (index % 2 === 0 ? -1 : 1) * (0.25 + (index % 6) * 0.16),
        spreadY: 0.2 + (index % 7) * 0.12,
      };
    });

    chips.current = created;

    return () => {
      created.forEach((chip) => {
        group.remove(chip.sprite);
        chip.sprite.material.map?.dispose();
        chip.sprite.material.dispose();
      });
      chips.current = [];
    };
  }, []);

  useEffect(
    () => () => {
      screen.texture.dispose();
      keyboard.texture.dispose();
    },
    [keyboard.texture, screen.texture],
  );

  useFrame(({ clock, viewport }) => {
    const progress = scroll.current;
    const time = clock.elapsedTime;
    const boost = 0.8 + progress * 2.6;
    const wide = viewport.aspect > 1.05;

    paintScreen(screen.context, time);
    screen.texture.needsUpdate = true;

    if (laptop.current) {
      laptop.current.rotation.y = Math.sin(time * 0.45) * 0.28 + (progress - 0.12) * 0.95;
      laptop.current.rotation.x = Math.sin(progress * Math.PI) * 0.18;
      laptop.current.position.y = (wide ? 2.45 : 3.35) - progress * (wide ? 3.7 : 4.4);
      laptop.current.position.x =
        Math.min(wide ? 1.55 : 0.35, viewport.width / 2 - 1.2) +
        Math.sin(progress * Math.PI) * 0.3;
      laptop.current.scale.setScalar(wide ? 1.05 : 0.72);
    }

    if (screenGroup.current) {
      screenGroup.current.rotation.x = -0.42 - progress * 0.22;
    }

    chips.current.forEach((chip) => {
      const cycle = 4.2 / chip.speed;
      const life = ((time * boost + chip.seed * cycle) % cycle) / cycle;
      const distance = life * 3.1;
      chip.sprite.position.set(
        chip.spreadX * distance,
        0.15 + chip.spreadY * distance,
        0.12 + distance,
      );
      const fade = life < 0.12 ? life / 0.12 : Math.max(0, 1 - life * 1.15);
      chip.sprite.material.opacity = fade * 0.16;
      chip.sprite.material.rotation = Math.sin(time * 0.7 + chip.seed) * 0.18;
    });
  });

  return (
    <group ref={laptop} position={[0.95, -0.2, 0]} scale={1.18}>
      <mesh position={[0, -1.05, 0.28]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[2.7, 0.09, 1.75]} />
        <meshBasicMaterial color="#1a1612" />
      </mesh>
      <mesh position={[0, -0.98, 0.32]} rotation={[-0.12, 0, 0]}>
        <planeGeometry args={[2.35, 1.15]} />
        <meshBasicMaterial map={keyboard.texture} />
      </mesh>
      <mesh position={[0, -0.72, -0.48]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 2.15, 16]} />
        <meshBasicMaterial color="#e6c27a" />
      </mesh>

      <group ref={screenGroup} position={[0, 0.05, -0.42]}>
        <mesh>
          <boxGeometry args={[2.62, 1.68, 0.07]} />
          <meshBasicMaterial color="#d7b56a" />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[2.46, 1.52, 0.05]} />
          <meshBasicMaterial color="#100e0c" />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[2.28, 1.36]} />
          <meshBasicMaterial map={screen.texture} />
        </mesh>
        <mesh position={[0, 0.78, 0.06]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color="#3a342c" />
        </mesh>
      </group>
    </group>
  );
}

function createScreen() {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 400;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Não foi possível desenhar a tela.");
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  paintScreen(context, 0);
  texture.needsUpdate = true;
  return { context, texture };
}

function paintScreen(context: CanvasRenderingContext2D, time: number) {
  const { canvas } = context;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#0c0e12";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "#17140f";
  context.fillRect(0, 0, canvas.width, 36);
  ["#c46b5a", "#d2a24a", "#6f9a62"].forEach((color, index) => {
    context.beginPath();
    context.fillStyle = color;
    context.arc(22 + index * 18, 18, 5, 0, Math.PI * 2);
    context.fill();
  });
  context.fillStyle = "#9a8d78";
  context.font = "16px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.fillText("inDev — solution.ts", 84, 23);

  const active = Math.floor(time * 1.4) % EDITOR.length;
  EDITOR.forEach((line, index) => {
    const y = 68 + index * 26;
    if (index === active) {
      context.fillStyle = "rgba(230, 194, 122, 0.14)";
      context.fillRect(12, y - 18, canvas.width - 24, 26);
    }
    context.fillStyle = "#6f6558";
    context.fillText(String(index + 1).padStart(2, "0"), 20, y);
    context.fillStyle = index === active ? "#f8e7c0" : "#e6c27a";
    context.fillText(line, 58, y);
  });

  if (Math.floor(time * 2) % 2 === 0) {
    const cursorLine = EDITOR[active] ?? "";
    context.fillStyle = "#f8e7c0";
    context.fillRect(58 + cursorLine.length * 9.6, 52 + active * 26, 8, 18);
  }
}

function createKeyboard() {
  const canvas = document.createElement("canvas");
  canvas.width = 520;
  canvas.height = 240;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Não foi possível desenhar o teclado.");
  context.fillStyle = "#16130f";
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let row = 0; row < 5; row += 1) {
    const count = row === 4 ? 8 : 13;
    for (let column = 0; column < count; column += 1) {
      const width = row === 4 && column === 4 ? 86 : 28;
      const x = 18 + column * 34 + (row === 4 && column > 4 ? 52 : 0);
      context.fillStyle = column % 5 === 0 ? "#e6c27a" : "#3a342c";
      roundRect(context, x, 18 + row * 40, width, 22, 4);
      context.fill();
    }
  }

  context.fillStyle = "#2a241c";
  roundRect(context, 190, 210, 140, 18, 8);
  context.fill();

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return { texture };
}

function createSnippetTexture(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Não foi possível desenhar o código.");

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "rgba(18, 14, 10, 0.35)";
  roundRect(context, 8, 16, canvas.width - 16, 64, 16);
  context.fill();
  context.strokeStyle = "rgba(230, 194, 122, 0.4)";
  context.lineWidth = 2;
  context.stroke();
  context.font = "600 28px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.fillStyle = "#f6e3b0";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function roundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

export function GoldScene({ scroll }: { scroll: ScrollRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0.15, 7.1], fov: 46 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <CodeLaptop scroll={scroll} />
    </Canvas>
  );
}
