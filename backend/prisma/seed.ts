import { PrismaClient } from '@prisma/client';

/**
 * Seed opcional: popula o banco com alguns capturados de exemplo.
 * Execute com: npm run db:seed
 */
const prisma = new PrismaClient();

const sample = [
  {
    pokemonId: 4,
    name: 'charmander',
    image:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
    type: 'fire',
    nickname: 'Charmy',
    level: 15,
    notes: 'Adora caminhar ao sol.',
  },
  {
    pokemonId: 25,
    name: 'pikachu',
    image:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    type: 'electric',
    nickname: 'Sparky',
    level: 22,
    notes: 'Primeiro companheiro da jornada.',
  },
];

async function main() {
  await prisma.capturedPokemon.deleteMany();
  await prisma.capturedPokemon.createMany({ data: sample });
  console.log(`✅ Seed concluído: ${sample.length} pokémon inseridos.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
