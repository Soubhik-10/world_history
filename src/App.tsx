import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, OrbitControls, Stars, useTexture } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  CirclePause,
  FastForward,
  Flame,
  Globe2,
  History,
  Layers3,
  Leaf,
  Map,
  Play,
  RotateCcw,
  ShieldAlert,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./App.css";

type EventType = "life" | "climate" | "civilization" | "war" | "discovery";
type WorldEvent = {
  year: number;
  title: string;
  kicker: string;
  body: string;
  type: EventType;
  detail: string;
};
const E = (
  year: number,
  title: string,
  kicker: string,
  body: string,
  type: EventType,
  detail: string,
): WorldEvent => ({ year, title, kicker, body, type, detail });

const EVENTS = [
  E(
    -252000000,
    "The Great Dying",
    "PERMIAN EXTINCTION",
    "Earth emerges from its largest known extinction. Almost all marine species are gone. Life begins again.",
    "climate",
    "A global catastrophe erased around 81% of marine species and transformed every ecosystem.",
  ),
  E(
    -230000000,
    "Dinosaurs Rise",
    "TRIASSIC PERIOD",
    "The first dinosaurs walk a recovering supercontinent and begin a reign lasting 165 million years.",
    "life",
    "Pangaea is hot and dry. Small early dinosaurs share the land with crocodile relatives.",
  ),
  E(
    -200000000,
    "Pangaea Breaks",
    "CONTINENTS IN MOTION",
    "The supercontinent fractures. New oceans open and isolated life evolves along separate paths.",
    "climate",
    "Rifting opens the Atlantic while continental drift continually redraws coastlines.",
  ),
  E(
    -145000000,
    "A World of Giants",
    "JURASSIC PERIOD",
    "Titanic sauropods cross fern forests while the first birds take to the sky.",
    "life",
    "Warm climates and high seas support immense biodiversity across the dinosaur world.",
  ),
  E(
    -130000000,
    "Flowers Transform Earth",
    "ANGIOSPERMS APPEAR",
    "Flowering plants spread, reshaping ecosystems through new partnerships with insects.",
    "life",
    "Their rapid diversification changes diets, landscapes, and the future of terrestrial life.",
  ),
  E(
    -66000000,
    "The Day the Sky Fell",
    "K-PG EXTINCTION",
    "An asteroid strikes near modern Mexico. Fire, darkness, and cold end the dinosaur age.",
    "climate",
    "The Chicxulub impact triggers global fires and an impact winter. Birds survive; most dinosaurs do not.",
  ),
  E(
    -56000000,
    "The Mammalian Dawn",
    "A VACANT WORLD",
    "Mammals rapidly diversify into ecological niches left empty by the extinction.",
    "life",
    "Within a few million years, new forms occupy forests, oceans, skies, and grasslands.",
  ),
  E(
    -7000000,
    "The First Steps",
    "HOMININ ORIGINS",
    "In Africa, our distant ancestors begin walking upright. Two free hands change the planet.",
    "life",
    "Bipedalism evolves long before large brains and becomes a defining feature of our lineage.",
  ),
  E(
    -2600000,
    "Stone Tools",
    "TECHNOLOGY BEGINS",
    "Early humans shape stone into reliable cutting edges, extending hand and mind.",
    "discovery",
    "Tool traditions preserve useful knowledge across generations for the first time.",
  ),
  E(
    -1000000,
    "Fire Becomes a Tool",
    "MASTERING THE FLAME",
    "Controlled fire brings warmth, protection, cooked food, and social nights.",
    "discovery",
    "Fire expands human habitats and may help fuel the evolution of larger brains.",
  ),
  E(
    -300000,
    "Homo Sapiens",
    "A NEW HUMAN",
    "An unusually social, imaginative species appears in Africa.",
    "life",
    "Our species evolves among several other human lineages, exchanging genes and ideas.",
  ),
  E(
    -70000,
    "Out of Africa",
    "THE GREAT MIGRATION",
    "Small groups cross into Eurasia and begin populating nearly every continent.",
    "civilization",
    "Successive migrations adapt to deserts, forests, coasts, tundra, and islands.",
  ),
  E(
    -40000,
    "The Symbolic Mind",
    "ART AND RITUAL",
    "Cave paintings, carvings, music, and burials reveal minds imagining unseen worlds.",
    "discovery",
    "Shared symbols allow larger groups to preserve identity, memory, and belief.",
  ),
  E(
    -20000,
    "The Ice Age",
    "LAST GLACIAL MAXIMUM",
    "Immense ice sheets cover the north. Humans survive at the edge of a frozen world.",
    "climate",
    "Sea levels are roughly 120 meters lower, exposing land bridges between continents.",
  ),
  E(
    -10000,
    "Seeds of Civilization",
    "AGRICULTURAL REVOLUTION",
    "Humans begin farming. Villages grow where hunters once wandered.",
    "civilization",
    "Independent farming traditions emerge in several regions and permanently alter landscapes.",
  ),
  E(
    -7500,
    "The First Cities",
    "URBAN LIFE",
    "Dense permanent settlements emerge. Thousands of strangers begin living together.",
    "civilization",
    "Specialized labor, trade, hierarchy, and shared infrastructure reshape daily life.",
  ),
  E(
    -3200,
    "Words Outlive Us",
    "WRITING INVENTED",
    "Mesopotamian marks preserve trade, law, prayer, and memory beyond one lifetime.",
    "discovery",
    "Writing turns administration into literature and gives later ages a direct voice from the past.",
  ),
  E(
    -2560,
    "The Great Pyramid",
    "ANCIENT EGYPT",
    "Thousands coordinate to raise a monument whose precision endures for millennia.",
    "civilization",
    "Its construction reflects a powerful state, expert logistics, and sophisticated engineering.",
  ),
  E(
    -1754,
    "Laws in Stone",
    "CODE OF HAMMURABI",
    "A Babylonian king records one of the earliest extensive public legal codes.",
    "civilization",
    "The code documents social hierarchy, commerce, property, family, and justice.",
  ),
  E(
    -1200,
    "Bronze Age Collapse",
    "CIVILIZATIONS FALL",
    "Palaces burn and trade networks fracture across the eastern Mediterranean.",
    "war",
    "War, migration, drought, and internal instability may all contribute to the upheaval.",
  ),
  E(
    -508,
    "Democracy Experimented",
    "ANCIENT ATHENS",
    "Citizens begin directly debating and voting on the affairs of their city-state.",
    "civilization",
    "Participation is radically limited by modern standards, yet the idea proves enduring.",
  ),
  E(
    -323,
    "Alexander's World",
    "AN EMPIRE DIVIDED",
    "Alexander dies after forging an enormous empire. Greek ideas travel beyond it.",
    "war",
    "Hellenistic kingdoms blend languages, scholarship, institutions, and trade across three continents.",
  ),
  E(
    -221,
    "China Unifies",
    "QIN DYNASTY",
    "Competing states unite under one emperor with standardized systems.",
    "civilization",
    "Writing, weights, currency, and roads help bind a vast territory into an enduring political idea.",
  ),
  E(
    476,
    "Rome Falls",
    "END OF AN EMPIRE",
    "The Western Roman Empire collapses after centuries of dominance.",
    "war",
    "Its eastern half continues for nearly a millennium while successor kingdoms transform Europe.",
  ),
  E(
    800,
    "The House of Wisdom",
    "ISLAMIC GOLDEN AGE",
    "Scholars preserve and expand knowledge in mathematics, astronomy, and medicine.",
    "discovery",
    "Translation and original research connect Greek, Persian, Indian, and Arabic scholarship.",
  ),
  E(
    1206,
    "The Mongol Expansion",
    "THE LARGEST LAND EMPIRE",
    "Genghis Khan unites the steppe and begins conquests across Eurasia.",
    "war",
    "The empire devastates cities while also intensifying exchange along long-distance routes.",
  ),
  E(
    1347,
    "The Black Death",
    "A WORLD IN MOURNING",
    "Plague spreads along trade routes and kills tens of millions.",
    "climate",
    "The demographic shock transforms labor, faith, economies, and political power.",
  ),
  E(
    1450,
    "Knowledge Multiplies",
    "THE PRINTING PRESS",
    "Movable type makes books dramatically cheaper and ideas easier to spread.",
    "discovery",
    "Printing accelerates literacy, science, public debate, and political change.",
  ),
  E(
    1492,
    "Worlds Collide",
    "COLUMBIAN EXCHANGE",
    "Sustained contact connects the Americas and Afro-Eurasia.",
    "civilization",
    "Crops, cultures, animals, conquest, slavery, and disease transform every connected society.",
  ),
  E(
    1543,
    "Earth Leaves the Center",
    "SCIENTIFIC REVOLUTION",
    "A Sun-centered model helps overturn humanity’s picture of the cosmos.",
    "discovery",
    "Observation and mathematics increasingly challenge inherited authority about nature.",
  ),
  E(
    1687,
    "A Clockwork Universe",
    "NEWTONIAN PHYSICS",
    "Laws of motion reveal that heaven and Earth obey the same mathematics.",
    "discovery",
    "A compact framework explains falling apples, ocean tides, and planetary orbits.",
  ),
  E(
    1760,
    "The Machine Age",
    "INDUSTRIAL REVOLUTION",
    "Steam and machinery multiply human power while carbon fills the air.",
    "discovery",
    "Production, transport, cities, wealth, labor, and the climate begin changing at unprecedented speed.",
  ),
  E(
    1776,
    "Age of Revolutions",
    "OLD ORDERS CHALLENGED",
    "Ideas of liberty and popular government inspire political revolutions.",
    "civilization",
    "Their promises expand over centuries through struggle, while exclusions and contradictions persist.",
  ),
  E(
    1859,
    "Life Evolves",
    "NATURAL SELECTION",
    "Darwin presents natural selection as the engine shaping life’s diversity.",
    "discovery",
    "Evolution unites biology and places humanity within the branching history of life.",
  ),
  E(
    1869,
    "The Elements Ordered",
    "PERIODIC TABLE",
    "The chemical elements fall into a pattern that predicts matter not yet discovered.",
    "discovery",
    "The table reveals deep regularities in the ingredients of the physical world.",
  ),
  E(
    1914,
    "The Great War",
    "WORLD WAR I",
    "Industrialized conflict consumes continents and dismantles empires.",
    "war",
    "Machine guns, artillery, gas, and mass mobilization scar a generation and redraw borders.",
  ),
  E(
    1939,
    "World at War",
    "WORLD WAR II",
    "The deadliest conflict in history engulfs the globe.",
    "war",
    "Genocide, total war, and atomic bombs kill tens of millions and reshape world power.",
  ),
  E(
    1945,
    "The Atomic Age",
    "POWER OVER MATTER",
    "Humanity gains the ability to destroy its own civilization.",
    "discovery",
    "Nuclear power promises energy while nuclear weapons impose a permanent existential risk.",
  ),
  E(
    1957,
    "The Space Age",
    "SPUTNIK",
    "The first artificial satellite begins orbiting Earth.",
    "discovery",
    "A small radio beacon turns outer space from imagination into a domain of human activity.",
  ),
  E(
    1969,
    "Footprints on the Moon",
    "APOLLO 11",
    "Life from Earth stands on another world and looks homeward.",
    "discovery",
    "The mission becomes a symbol of technological ambition and planetary perspective.",
  ),
  E(
    1971,
    "A Computer on a Chip",
    "MICROPROCESSOR",
    "General-purpose computing shrinks onto a tiny piece of silicon.",
    "discovery",
    "Exponential improvements prepare a digital transformation of work, culture, and communication.",
  ),
  E(
    1989,
    "The Web Awakens",
    "A CONNECTED PLANET",
    "Linked information becomes the World Wide Web, binding billions into one network.",
    "discovery",
    "Publishing and communication become global, immediate, participatory, and difficult to govern.",
  ),
  E(
    2003,
    "Reading the Human Code",
    "HUMAN GENOME PROJECT",
    "Scientists complete a reference sequence of the human genome.",
    "discovery",
    "A new era of biology opens, revealing both our shared inheritance and individual variation.",
  ),
  E(
    2020,
    "A Planet Pauses",
    "COVID-19 PANDEMIC",
    "A novel virus exposes global vulnerability and scientific cooperation.",
    "climate",
    "Billions alter daily life while vaccines are developed at unprecedented speed.",
  ),
  E(
    2026,
    "The Present Moment",
    "THE CHOICE IS OURS",
    "Eight billion humans share a fragile, warming, astonishing planet.",
    "civilization",
    "Our tools are more powerful than ever. What happens next remains genuinely open.",
  ),
];

const COLORS: Record<EventType, string> = {
  life: "#9ee883",
  climate: "#a9d9ff",
  civilization: "#ffd98a",
  war: "#ff745c",
  discovery: "#80ceff",
};
const formatYear = (year: number) =>
  year <= -1000000
    ? `${Math.abs(year / 1000000).toFixed(Math.abs(year) % 1000000 ? 1 : 0)} MILLION YEARS AGO`
    : year < -10000
      ? `${Math.abs(Math.round(year / 1000)).toLocaleString()},000 YEARS AGO`
      : year < 0
        ? `${Math.abs(Math.round(year)).toLocaleString()} BCE`
        : `${Math.round(year).toLocaleString()} CE`;
const certaintyFor = (year: number) =>
  year < -100000
    ? "Approximate geological range"
    : year < -3000
      ? "Approximate archaeological date"
      : year < 1500
        ? "Conventional historical date"
        : "Documented historical date";
const evidenceFor = (event: WorldEvent) =>
  event.type === "life"
    ? "Fossils · genetics · archaeology"
    : event.type === "climate"
      ? "Geology · climate proxies · archaeology"
      : event.type === "discovery"
        ? "Artifacts · texts · scientific record"
        : "Texts · archaeology · material record";

const locationFor = (event: WorldEvent) => {
  const locations: Record<string, string> = {
    "The Day the Sky Fell": "Chicxulub, present-day Mexico",
    "The First Steps": "East and Central Africa",
    "Homo Sapiens": "Africa",
    "Out of Africa": "Africa to Eurasia",
    "The Ice Age": "Global, strongest in the Northern Hemisphere",
    "The Great Pyramid": "Giza, Egypt",
    "Democracy Experimented": "Athens, Greece",
    "China Unifies": "China",
    "Rome Falls": "Western Roman Empire",
    "The House of Wisdom": "Baghdad",
    "The Black Death": "Afro-Eurasia",
    "Worlds Collide": "Atlantic world",
    "The Great War": "Europe and global theaters",
    "World at War": "Global",
    "The Atomic Age": "Hiroshima and Nagasaki, Japan",
    "Footprints on the Moon": "Sea of Tranquility / global effort",
  };
  return (
    locations[event.title] ??
    (event.year < -10000 ? "Global / multiple regions" : "Multiple regions")
  );
};
const consequencesFor = (event: WorldEvent) =>
  event.type === "war"
    ? "Political borders, populations, institutions, and collective memory were permanently altered."
    : event.type === "climate"
      ? "Ecosystems and populations adapted, migrated, declined, or disappeared as conditions changed."
      : event.type === "life"
        ? "New biological possibilities reshaped ecosystems and the later course of evolution."
        : event.type === "discovery"
          ? "Knowledge became cumulative, changing what later societies could understand and build."
          : "Institutions, trade, settlement, and social organization changed across generations.";
const coordinatesFor = (event: WorldEvent): [number, number] => {
  const map: Record<string, [number, number]> = {
    "The Day the Sky Fell": [21, -89],
    "The First Steps": [3, 36],
    "Homo Sapiens": [8, 34],
    "Out of Africa": [14, 42],
    "The Great Pyramid": [30, 31],
    "Democracy Experimented": [38, 23],
    "China Unifies": [34, 109],
    "Rome Falls": [42, 12],
    "The House of Wisdom": [33, 44],
    "The Black Death": [43, 35],
    "Worlds Collide": [24, -45],
    "The Great War": [49, 15],
    "World at War": [45, 20],
    "The Atomic Age": [34.4, 132.45],
    "Footprints on the Moon": [0, 0],
  };
  return map[event.title] ?? [12, 15];
};
const latLonToVector = (lat: number, lon: number, radius: number) => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
};

type EffectKind = "impact" | "blast" | "route" | "spread" | "region" | "point";
type MapMode = "satellite" | "climate" | "movement" | "conflict";
type DetailLevel = "global" | "regional" | "local";
const STAGES = ["Context", "Onset", "Peak", "Aftermath", "Legacy"];
const stageDescription = (event: WorldEvent, stage: number) => [
  `Conditions before ${event.title.toLowerCase()}: ${event.detail}`,
  `The event begins around ${formatYear(event.year)} in ${locationFor(event)}.`,
  `${event.body}`,
  `Immediate effects: ${consequencesFor(event)}`,
  `Historical legacy: ${event.detail}`,
][stage];
const effectFor = (event: WorldEvent): EffectKind => {
  if (event.title === "The Day the Sky Fell") return "impact";
  if (event.title === "The Atomic Age") return "blast";
  if (["Out of Africa", "Worlds Collide", "The Mongol Expansion"].includes(event.title)) return "route";
  if (["The Black Death", "A Planet Pauses"].includes(event.title)) return "spread";
  if (event.type === "war" || event.type === "climate") return "region";
  return "point";
};
const effectLabel = (event: WorldEvent) => ({
  impact: "Documented impact location and affected zone",
  blast: "Documented detonation locations and blast-zone reference",
  route: "Historically evidenced movement route",
  spread: "Documented geographic spread network",
  region: "Regional event concentration",
  point: "Primary documented location",
})[effectFor(event)];
const secondaryCoordinates = (event: WorldEvent): [number, number][] => {
  const routes: Record<string, [number, number][]> = {
    "Out of Africa": [[14, 42], [35, 55], [45, 90], [-15, 130]],
    "Worlds Collide": [[38, -9], [24, -45], [20, -75]],
    "The Mongol Expansion": [[47, 103], [40, 70], [50, 30], [35, 110]],
    "The Black Death": [[43, 35], [45, 12], [49, 2], [52, 15]],
    "A Planet Pauses": [[30, 114], [45, 12], [40, -74], [-23, -46]],
    "World at War": [[52, 13], [35, 139], [52, 0], [34, -118]],
    "The Atomic Age": [[34.4, 132.45], [32.75, 129.87]],
  };
  return routes[event.title] ?? [];
};
const pointName = (event: WorldEvent, index: number) => {
  const names: Record<string, string[]> = {
    "The Atomic Age": ["Hiroshima", "Hiroshima", "Nagasaki"],
    "The Day the Sky Fell": ["Chicxulub impact site"],
    "Out of Africa": ["Northeast Africa", "Arabian Peninsula", "Central Asia", "Sahul"],
    "Worlds Collide": ["Atlantic crossing", "Iberia", "Mid-Atlantic", "Caribbean"],
    "The Black Death": ["Black Sea routes", "Black Sea", "Italy", "France", "Central Europe"],
    "A Planet Pauses": ["Initial documented outbreak", "Wuhan", "Europe", "North America", "South America"],
    "World at War": ["European theater", "Central Europe", "Japan", "Britain", "United States"],
  };
  return names[event.title]?.[index] ?? (index === 0 ? locationFor(event) : `Affected location ${index}`);
};
const arcBetween = (from: [number, number], to: [number, number]) => {
  const a = latLonToVector(from[0], from[1], 2.08);
  const b = latLonToVector(to[0], to[1], 2.08);
  const mid = a.clone().add(b).normalize().multiplyScalar(2.45);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  return curve.getPoints(40);
};

function SurfaceEffects({ event, stage, mode, detail, showLabels }: { event: WorldEvent; stage: number; mode: MapMode; detail: DetailLevel; showLabels: boolean }) {
  const primary = coordinatesFor(event);
  const points = [primary, ...secondaryCoordinates(event)];
  const kind = effectFor(event);
  const stageStrength = Math.max(0.12, stage / 4);
  const showRoutes = mode === "movement" || kind === "route" || kind === "spread";
  const pointLimit = detail === "global" ? 2 : detail === "regional" ? 4 : points.length;
  return (
    <group>
      {points.slice(0, pointLimit).map(([lat, lon], i) => {
        const pos = latLonToVector(lat, lon, 2.075);
        const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize());
        return <group key={`${lat}-${lon}`} position={pos} quaternion={quaternion}>
          <mesh scale={0.7 + stageStrength * 0.5}><sphereGeometry args={[i === 0 ? 0.045 : 0.025, 16, 16]} /><meshBasicMaterial color={COLORS[event.type]} transparent opacity={stageStrength} /></mesh>
          <mesh scale={(kind === "blast" || kind === "impact" ? 2.2 : 1) * (0.4 + stageStrength)}><ringGeometry args={[0.08, 0.105, 48]} /><meshBasicMaterial color={COLORS[event.type]} transparent opacity={0.25 + stageStrength * 0.6} side={THREE.DoubleSide} /></mesh>
          {(kind === "blast" || kind === "impact" || kind === "region") && <mesh scale={(kind === "blast" ? 4 : 2.4) * (0.35 + stageStrength)}><ringGeometry args={[0.1, 0.115, 48]} /><meshBasicMaterial color={COLORS[event.type]} transparent opacity={stageStrength * 0.32} side={THREE.DoubleSide} /></mesh>}
          <pointLight color={COLORS[event.type]} intensity={(kind === "blast" ? 4 : 1.6) * stageStrength} distance={kind === "blast" ? 1.4 : 0.7} />
          {showLabels && (i === 0 || detail !== "global") && <Html position={[0, 0.13, 0.08]} center distanceFactor={7} zIndexRange={[8, 0]}>
            <div className="map-callout" style={{ "--callout": COLORS[event.type] } as React.CSSProperties}>
              <small>{STAGES[stage]} · {effectLabel(event)}</small>
              <strong>{pointName(event, i)}</strong>
              <span>{Math.abs(lat).toFixed(1)}°{lat >= 0 ? "N" : "S"} · {Math.abs(lon).toFixed(1)}°{lon >= 0 ? "E" : "W"}</span>
            </div>
          </Html>}
        </group>;
      })}
      {showRoutes && secondaryCoordinates(event).slice(0, stage + 1).map((to, i) =>
        <Line key={i} points={arcBetween(i === 0 ? primary : secondaryCoordinates(event)[i - 1], to)} color={COLORS[event.type]} lineWidth={kind === "spread" ? 0.8 : 1.4} transparent opacity={0.25 + stageStrength * 0.7} />
      )}
    </group>
  );
}

function Earth({ event, focused, stage, mode, detail }: { event: WorldEvent; focused: boolean; stage: number; mode: MapMode; detail: DetailLevel }) {
  const group = useRef<THREE.Group>(null),
    clouds = useRef<THREE.Mesh>(null);
  const [surface, normal, specular, cloudTexture] = useTexture([
    "/earth_atmos_2048.jpg",
    "/earth_normal_2048.jpg",
    "/earth_specular_2048.jpg",
    "/earth_clouds_1024.png",
  ]);
  useFrame((_, d) => {
    if (group.current) {
      const targetScale = detail === "global" ? 1 : detail === "regional" ? 1.18 : 1.38;
      const scale = THREE.MathUtils.damp(group.current.scale.x, targetScale, 3, d);
      group.current.scale.setScalar(scale);
      if (focused) {
        const [lat, lon] = coordinatesFor(event);
        group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, THREE.MathUtils.degToRad(lat), 2.8, d);
        group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, THREE.MathUtils.degToRad(-90 - lon), 2.8, d);
        group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, 0, 2.8, d);
      } else {
        group.current.rotation.y += d * 0.035;
        group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.08, 1.5, d);
      }
    }
    if (clouds.current) clouds.current.rotation.y += d * 0.035;
  });
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[2, 128, 128]} />
        <meshStandardMaterial
          map={surface}
          normalMap={normal}
          normalScale={new THREE.Vector2(0.65, 0.65)}
          roughnessMap={specular}
          roughness={0.78}
          metalness={0.02}
          color={mode === "climate" ? "#b6d7e2" : mode === "conflict" ? "#cba6a0" : "#ffffff"}
        />
      </mesh>
      <mesh ref={clouds} scale={1.013}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          map={cloudTexture}
          alphaMap={cloudTexture}
          color="#f7fcff"
          transparent
          opacity={0.5}
          roughness={1}
          depthWrite={false}
        />
      </mesh>
      <mesh scale={1.048}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial
          color="#5ebdff"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>
      {mode !== "satellite" && <mesh scale={1.025}><sphereGeometry args={[2, 48, 48]} /><meshBasicMaterial color={mode === "climate" ? "#69c8ff" : mode === "movement" ? "#ffd98a" : "#ff5f49"} wireframe transparent opacity={0.055} /></mesh>}
      <SurfaceEffects event={event} stage={stage} mode={mode} detail={detail} showLabels={focused} />
    </group>
  );
}

function World({ event, focused, stage, mode, detail }: { event: WorldEvent; focused: boolean; stage: number; mode: MapMode; detail: DetailLevel }) {
  return (
    <Canvas camera={{ position: [0, 0.15, 7.4], fov: 38 }} dpr={[1, 1.7]}>
      <color attach="background" args={["#030609"]} />
      <ambientLight intensity={1.15} />
      <hemisphereLight args={["#b7d7e8", "#111820", 1.8]} />
      <pointLight position={[-4, 2, 4]} intensity={10} color="#d9edf4" />
      <pointLight
        position={[4, -2, -3]}
        intensity={8}
        color={COLORS[event.type]}
      />
      <Stars
        radius={80}
        depth={40}
        count={2200}
        factor={2.5}
        saturation={0.3}
        fade
        speed={0.25}
      />
      <Earth event={event} focused={focused} stage={stage} mode={mode} detail={detail} />
      <OrbitControls
        enablePan={false}
        minDistance={5.5}
        maxDistance={9}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}

function App() {
  const presentIndex = EVENTS.findIndex((e) => e.year === 2026);
  const [position, setPosition] = useState(presentIndex);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [stage, setStage] = useState(2);
  const [stagePlaying, setStagePlaying] = useState(false);
  const [mapMode, setMapMode] = useState<MapMode>("satellite");
  const [detail, setDetail] = useState<DetailLevel>("global");
  const [compare, setCompare] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const index = Math.min(EVENTS.length - 1, Math.max(0, Math.round(position))),
    event = EVENTS[index],
    lo = Math.floor(position),
    hi = Math.min(EVENTS.length - 1, lo + 1),
    progress = position - lo;
  const displayYear =
      EVENTS[lo].year + (EVENTS[hi].year - EVENTS[lo].year) * progress,
    accent = COLORS[event.type];
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () =>
        setPosition((p) =>
          p >= EVENTS.length - 1
            ? 0
            : Math.min(EVENTS.length - 1, p + 0.006 * speed),
        ),
      40,
    );
    return () => clearInterval(id);
  }, [playing, speed]);
  useEffect(() => {
    if (!stagePlaying) return;
    const id = setInterval(() => setStage((s) => s >= 4 ? 0 : s + 1), 1800);
    return () => clearInterval(id);
  }, [stagePlaying]);
  useEffect(() => {
    if (!soundOn) return;
    const AudioContextCtor = window.AudioContext;
    const context = new AudioContextCtor();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = event.type === "war" ? "sawtooth" : event.type === "climate" ? "sine" : "triangle";
    oscillator.frequency.value = 110 + index * 4 + stage * 24;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.025, context.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.35);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(); oscillator.stop(context.currentTime + 0.38);
    return () => void context.close();
  }, [event.type, index, soundOn, stage]);
  const go = (i: number) => {
    setPlaying(false);
    setDetailsOpen(false);
    setStage(2);
    setPosition(Math.max(0, Math.min(EVENTS.length - 1, i)));
  };
  const move = (n: number) => go(index + n);
  const showDetails = () => {
    setDetailsOpen(true);
  };
  const togglePlaying = () => {
    setDetailsOpen(false);
    setDossierOpen(false);
    setPlaying((p) => !p);
  };
  return (
    <main style={{ "--era": accent } as React.CSSProperties}>
      <div className="world">
        <div className={compare ? "world-compare-grid" : "world-single"}>
          <div className="world-pane">
            <World event={event} focused={detailsOpen} stage={stage} mode={mapMode} detail={detail} />
            {compare && <span className="compare-label">SELECTED · {event.title}</span>}
          </div>
          {compare && <div className="world-pane">
            <World event={EVENTS[Math.max(0, index - 1)]} focused stage={stage} mode={mapMode} detail={detail} />
            <span className="compare-label">PREVIOUS · {EVENTS[Math.max(0, index - 1)].title}</span>
          </div>}
        </div>
      </div>
      <div className="grain" />
      <header>
        <div className="brand">
          <span className="brand-mark">
            <Globe2 size={15} />
          </span>
          <div>
            <b>EARTH HISTORY OBSERVATORY</b>
            <small>GEOLOGICAL AND HUMAN HISTORY TO THE PRESENT</small>
          </div>
        </div>
        <div className="header-actions">
          <button onClick={() => setCompare(c => !c)} className={compare ? "active-tool" : ""}><Columns2 size={15} /> Compare</button>
          <button onClick={() => setSourcesOpen(true)}><Map size={15} /> Sources</button>
          <button className="icon-btn" onClick={() => setSoundOn(s => !s)}>{soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}</button>
          <button onClick={() => setArchiveOpen(true)}>
            <History size={15} /> All events <em>{EVENTS.length}</em>
          </button>
          <button className="icon-btn" onClick={() => go(presentIndex)}>
            <RotateCcw size={15} />
          </button>
        </div>
      </header>
      <section className={`narrative ${detailsOpen ? "visible" : ""}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={event.title}
            initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
            transition={{ duration: 0.75 }}
          >
            <div className="eyebrow">
              <span /> {event.kicker}
            </div>
            <h1>{event.title}</h1>
            <p>{event.body}</p>
            <div className="main-briefing">
              <section className="briefing-wide">
                <small>WHAT HAPPENED</small>
                <strong>{event.detail}</strong>
              </section>
              <section>
                <small>WHERE</small>
                <strong>{locationFor(event)}</strong>
              </section>
              <section>
                <small>DATE CONFIDENCE</small>
                <strong>{certaintyFor(event.year)}</strong>
              </section>
              <section className="briefing-wide">
                <small>LONG-TERM CONSEQUENCES</small>
                <strong>{consequencesFor(event)}</strong>
              </section>
              <section>
                <small>EVIDENCE</small>
                <strong>{evidenceFor(event)}</strong>
              </section>
              <button onClick={() => setDossierOpen(true)}>
                <small>DETAILED DOSSIER</small>
                <strong>Open full record</strong>
                <ChevronRight size={13} />
              </button>
            </div>
            <div className="event-tag">
              {event.type === "war" ? (
                <ShieldAlert size={12} />
              ) : event.type === "life" ? (
                <Leaf size={12} />
              ) : (
                <Flame size={12} />
              )}{" "}
              {event.type}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
      <button className={`event-prompt ${detailsOpen ? "hidden" : ""}`} onClick={showDetails}>
        <span><small>{formatYear(event.year)} · {event.kicker}</small><strong>{event.title}</strong></span>
        <b>DETAILS <ChevronRight size={14} /></b>
      </button>
      <button className={`hide-details ${detailsOpen ? "visible" : ""}`} onClick={() => setDetailsOpen(false)}>
        <X size={13} /> Close details
      </button>
      <aside className="explore-tools">
        <div className="tool-group">
          <small><Layers3 size={11} /> MAP MODE</small>
          {(["satellite", "climate", "movement", "conflict"] as MapMode[]).map(mode =>
            <button key={mode} className={mapMode === mode ? "active" : ""} onClick={() => setMapMode(mode)}>{mode}</button>
          )}
        </div>
        <div className="tool-group">
          <small><Globe2 size={11} /> SCALE</small>
          {(["global", "regional", "local"] as DetailLevel[]).map(level =>
            <button key={level} className={detail === level ? "active" : ""} onClick={() => setDetail(level)}>{level}</button>
          )}
        </div>
      </aside>
      <section className={`stage-player ${detailsOpen ? "visible" : ""}`}>
        <div className="stage-head"><small>EVENT PLAYBACK</small><strong>{STAGES[stage]}</strong><button onClick={() => setStagePlaying(p => !p)}>{stagePlaying ? <CirclePause size={13} /> : <Play size={13} fill="currentColor" />}</button></div>
        <p>{stageDescription(event, stage)}</p>
        <div className="stage-rail">{STAGES.map((name, i) => <button key={name} className={i === stage ? "active" : i < stage ? "passed" : ""} onClick={() => { setStage(i); setStagePlaying(false); }}><i /><span>{name}</span></button>)}</div>
      </section>
      <nav className={`nearby-events ${detailsOpen ? "visible" : ""}`} aria-label="Nearby historical events">
        <small>NEARBY IN THE RECORD</small>
        <button disabled={index === 0} onClick={() => move(-1)}>
          <ChevronLeft size={13} />
          <span><em>PREVIOUS</em><b>{EVENTS[Math.max(0, index - 1)].title}</b></span>
        </button>
        <button disabled={index === EVENTS.length - 1} onClick={() => move(1)}>
          <span><em>NEXT</em><b>{EVENTS[Math.min(EVENTS.length - 1, index + 1)].title}</b></span>
          <ChevronRight size={13} />
        </button>
      </nav>
      <aside className={`stats-panel history-panel ${detailsOpen ? "visible" : ""}`}>
        <div className="panel-label">
          RESEARCH CONTEXT <span>{playing ? "TRAVELING" : "PAUSED"}</span>
        </div>
        <div className="earth-stat">
          <small>DISPLAYED DATE</small>
          <strong>{formatYear(displayYear)}</strong>
        </div>
        <div className="earth-stat">
          <small>DATE PRECISION</small>
          <strong>{certaintyFor(event.year)}</strong>
        </div>
        <div className="earth-stat">
          <small>EVIDENCE BASE</small>
          <strong>{evidenceFor(event)}</strong>
        </div>
        <div className="earth-stat">
          <small>SURFACE OVERLAY</small>
          <strong>{effectLabel(event)}</strong>
        </div>
        <div className="earth-stat">
          <small>NEXT LANDMARK</small>
          <strong>{EVENTS[hi].title}</strong>
        </div>
        <div className="passage">
          <i style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="accuracy-note">
          Dates before written records are estimates and may change with new
          evidence.
        </div>
      </aside>
      <section className="timeline">
        <div className="timeline-top">
          <span>252 MILLION YEARS AGO</span>
          <strong>{formatYear(displayYear)}</strong>
          <span>PRESENT · 2026 CE</span>
        </div>
        <input
          className="time-scrubber"
          type="range"
          min="0"
          max={EVENTS.length - 1}
          step=".001"
          value={position}
          onChange={(e) => {
            setPosition(Number(e.target.value));
            setPlaying(false);
            setDetailsOpen(false);
          }}
        />
        <div className="event-rail">
          {EVENTS.map((e, i) => (
            <button
              key={e.title}
              aria-label={e.title}
              className={
                Math.abs(i - position) < 0.5
                  ? "active"
                  : i < position
                    ? "passed"
                    : ""
              }
              style={{ "--dot": COLORS[e.type] } as React.CSSProperties}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div className="controls">
          <button onClick={() => move(-1)}>
            <ChevronLeft size={16} />
          </button>
          <button className="play" onClick={togglePlaying}>
            {playing ? (
              <CirclePause size={18} />
            ) : (
              <Play size={18} fill="currentColor" />
            )}
          </button>
          <button onClick={() => move(1)}>
            <ChevronRight size={16} />
          </button>
          <button onClick={() => setSpeed((s) => (s === 4 ? 1 : s * 2))}>
            <FastForward size={15} /> {speed}x
          </button>
          <span className="timeline-hint">
            DRAG THROUGH {EVENTS.length} HISTORICAL LANDMARKS
          </span>
        </div>
      </section>
      <AnimatePresence>
        {sourcesOpen && <motion.aside className="archive sources-panel" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
          <div className="archive-head"><div><small>EVIDENCE & PROVENANCE</small><h2>Sources</h2><p>Authoritative starting points for the selected event and globe.</p></div><button onClick={() => setSourcesOpen(false)}><X /></button></div>
          <article><small>GLOBE DATA</small><h3>NASA Blue Marble</h3><p>Satellite-derived global surface imagery used by the factual Earth model.</p><a href="https://earthobservatory.nasa.gov/features/BlueMarble" target="_blank">NASA Earth Observatory ↗</a></article>
          <article><small>SELECTED EVENT</small><h3>{event.title}</h3><p>{evidenceFor(event)}. Date confidence: {certaintyFor(event.year)}.</p><a href="https://www.si.edu/explore" target="_blank">Smithsonian collections ↗</a></article>
          <article><small>GEOLOGICAL RECORD</small><h3>USGS</h3><p>Earth science, hazards, geologic time, and measured geographic data.</p><a href="https://www.usgs.gov/" target="_blank">U.S. Geological Survey ↗</a></article>
          <article><small>HISTORICAL RECORD</small><h3>Library of Congress</h3><p>Primary-source maps, photographs, documents, and archived materials.</p><a href="https://www.loc.gov/" target="_blank">Library of Congress ↗</a></article>
        </motion.aside>}
        {archiveOpen && (
          <motion.aside
            className="archive event-archive"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
          >
            <div className="archive-head">
              <div>
                <small>HISTORICAL RECORD</small>
                <h2>Earth Archive</h2>
                <p>Approximate dates are clearly identified.</p>
              </div>
              <button onClick={() => setArchiveOpen(false)}>
                <X />
              </button>
            </div>
            {EVENTS.map((e, i) => (
              <button
                className={i === index ? "selected" : ""}
                key={e.title}
                onClick={() => {
                  go(i);
                  setArchiveOpen(false);
                }}
              >
                <i style={{ background: COLORS[e.type] }} />
                <div>
                  <small>
                    {formatYear(e.year)} · {certaintyFor(e.year)}
                  </small>
                  <h3>{e.title}</h3>
                  <p>{e.body}</p>
                  <em>{e.detail}</em>
                  <mark>{evidenceFor(e)}</mark>
                </div>
              </button>
            ))}
          </motion.aside>
        )}
        {dossierOpen && (
          <motion.div
            className="modal-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="decision-card dossier"
              initial={{ scale: 0.92, y: 30 }}
              animate={{ scale: 1, y: 0 }}
            >
              <button className="close" onClick={() => setDossierOpen(false)}>
                <X size={18} />
              </button>
              <small>EVENT DOSSIER · {formatYear(displayYear)}</small>
              <h2>{event.title}</h2>
              <p className="dossier-lead">{event.body}</p>
              <div className="dossier-grid">
                <section><small>WHERE</small><strong>{locationFor(event)}</strong></section>
                <section><small>DATE CONFIDENCE</small><strong>{certaintyFor(event.year)}</strong></section>
                <section><small>WHAT CHANGED</small><strong>{event.detail}</strong></section>
                <section><small>LONG-TERM CONSEQUENCES</small><strong>{consequencesFor(event)}</strong></section>
                <section><small>HOW WE KNOW</small><strong>{evidenceFor(event)}</strong></section>
                <section><small>POSITION IN RECORD</small><strong>Landmark {index + 1} of {EVENTS.length}</strong></section>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
export default App;
