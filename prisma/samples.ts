import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const frame = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const shelf = [
  {
    id: "sh-foyer",
    kind: "work",
    title: "The foyer",
    slug: "the-foyer",
    line: "The first room, finished before the doors.",
    body: "Arrival, signage, and a floor that is ready when the first car reaches the gate.",
    lane: "Events",
    meta: "Events",
    imagePath: frame("photo-1531058020387-3be344556be6"),
    imageAlt: "A hall set before the guests arrive.",
  },
  {
    id: "sh-cue",
    kind: "work",
    title: "The last cue",
    slug: "the-last-cue",
    line: "The light check, before the crowd takes the room.",
    body: "Sound, light, and a stage that is finished before the first guest is in the room.",
    lane: "Concerts",
    meta: "Concerts",
    imagePath: frame("photo-1514525253161-7a46d19cd819"),
    imageAlt: "Stage light over a concert room.",
  },
  {
    id: "sh-exhibit",
    kind: "service",
    title: "Exhibitions and trade floors",
    slug: "exhibitions",
    line: "A route through the hall.",
    body: "Signage, power, and public hours that start on time.",
    lane: "05",
    meta: "Exhibitions",
    imagePath: frame("photo-1587825140708-dfaf72ae4b04"),
    imageAlt: "An exhibition floor before the public hours.",
  },
  {
    id: "sh-hour",
    kind: "news",
    title: "The hour before the doors",
    slug: "the-hour-before-the-doors",
    line: "The hall is already set when the first car reaches the gate.",
    body: "The stage is tested the day before. The running order is in the room.",
    lane: "Studio",
    meta: "1 December 2026",
    imagePath: frame("photo-1475721027785-f74eccf877e2"),
    imageAlt: "A seated hall before the programme begins.",
  },
  {
    id: "sh-floor",
    kind: "career",
    title: "Floor producer",
    slug: "floor-producer",
    line: "The person who keeps the running order in the room.",
    body: "A short note on rooms you have already run.\nThe kind of day you want to be responsible for.",
    lane: "Production",
    meta: "Full time",
    imagePath: "",
    imageAlt: "",
  },
];

async function main() {
  for (const item of shelf) {
    await prisma.shelfItem.upsert({
      where: { id: item.id },
      create: item,
      update: item,
    });
  }
  await prisma.client.upsert({
    where: { id: "cli-house" },
    create: {
      id: "cli-house",
      organisation: "House Desk",
      contact: "Studio book",
      email: "",
      note: "A mark added from the desk. It sits with the other clients.",
      imagePath: "/clients/sample-house.svg",
    },
    update: {
      organisation: "House Desk",
      contact: "Studio book",
      note: "A mark added from the desk. It sits with the other clients.",
      imagePath: "/clients/sample-house.svg",
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
