import { openai } from './openai.js'
import { Document } from '@langchain/core/documents'
import { MemoryVectorStore } from '@langchain/classic/vectorstores/memory'
import { OpenAIEmbeddings } from '@langchain/openai'

const movies = [
  {
    id: 1,
    title: 'Inception',
    description:
      "A skilled thief who steals secrets from within the subconscious is offered a chance to have his criminal record erased if he can successfully plant an idea in a target's mind.",
  },
  {
    id: 2,
    title: 'The Grand Budapest Hotel',
    description:
      'A legendary concierge at a famous European hotel and his trusted lobby boy become embroiled in the theft of a priceless painting and a bitter family dispute over an enormous fortune.',
  },
  {
    id: 3,
    title: 'Get Out',
    description:
      "A young African-American man visits his white girlfriend's family estate, where increasingly disturbing discoveries lead him to uncover a terrifying secret.",
  },
  {
    id: 4,
    title: 'Spirited Away',
    description:
      'A ten-year-old girl wanders into a mysterious world of spirits and must find the courage to free herself and her parents from the enchantment of a powerful witch.',
  },
  {
    id: 5,
    title: 'The Shawshank Redemption',
    description:
      'A banker wrongly convicted of murder forms an unlikely friendship with a fellow inmate as they find solace and eventual redemption through acts of common decency over two decades in prison.',
  },
  {
    id: 6,
    title: 'Mad Max: Fury Road',
    description:
      'In a post-apocalyptic wasteland, a drifter and a rebellious warrior join forces to flee a tyrannical warlord in a high-octane chase across the desert.',
  },
  {
    id: 7,
    title: 'La La Land',
    description:
      'An aspiring actress and a jazz musician fall in love while pursuing their dreams in Los Angeles, navigating the bittersweet tension between ambition and romance.',
  },
  {
    id: 8,
    title: 'Parasite',
    description:
      'A poor family schemes their way into employment with a wealthy household, setting off an unexpected chain of events that exposes deep class divides.',
  },
  {
    id: 9,
    title: 'Jurassic Park',
    description:
      'A paleontologist and a group of visitors must fight for survival when the genetically engineered dinosaurs at a theme park break free from their enclosures.',
  },
  {
    id: 10,
    title: 'The Silence of the Lambs',
    description:
      'A young FBI trainee seeks the help of an imprisoned and manipulative cannibalistic serial killer to catch another killer who skins his victims.',
  },
]

const createStore = () =>
  MemoryVectorStore.fromDocuments(
    movies.map(
      (movie) =>
        new Document({
          pageContent: `Title: ${movie.title}\n${movie.description}`,
          metadata: { source: movie.id, title: movie.title },
        }),
    ),
    new OpenAIEmbeddings(),
  )

const search = async (query, count = 4) => {
  const store = await createStore()
  return store.similaritySearchWithScore(query, count)
}

const query = process.argv[2] || 'a movie that will make me feel like I am crazy'
const results = await search(query)

results.forEach(([doc, score]) => {
  console.log(`[${(score * 100).toFixed(1)}%] ${doc.metadata.title}`)
  console.log(`  ${doc.pageContent.split('\n')[1]}\n`)
})
