import { prisma } from "../src/config/db.js";

const creatorId = "0f76d353-37aa-411b-b189-66ccf72f7e83";

const movies = [
  {
    title: "Inception",
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    releaseYear: new Date("2010-07-16"),
    runtime: 148,
    genres: ["Sci-Fi"],
  },
  {
    title: "The Dark Knight",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    releaseYear: new Date("2008-07-18"),
    runtime: 152,
    genres: ["Action"],
  },
  {
    title: "The Dark bright",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    releaseYear: new Date("2008-07-18"),
    runtime: 152,
    genres: ["Action"],
  },
  {
    title: "The Dark Overnight",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    releaseYear: new Date("2008-07-18"),
    runtime: 152,
    genres: ["Action"],
  },
  {
    title: "The Goodfollen",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    releaseYear: new Date("2008-07-18"),
    runtime: 152,
    genres: ["Action"],
  },
];

const main = async () => {
  await prisma.$connect();
  console.log("Seeding movies database...");

  const creator = await prisma.user.findUnique({
    where: { id: creatorId },
    select: { id: true },
  });

  if (!creator) {
    throw new Error(`Seed creator user ${creatorId} was not found`);
  }

  for (const movie of movies) {
    await prisma.movie.create({
      data: { ...movie, createdBy: creator.id },
    });
    console.log(`Created movie: ${movie.title}`);
  }
  console.log("Seeding completed.");
};

try {
  await main();
} catch (error) {
  console.error("Movie seeding failed:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}