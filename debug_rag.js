import { aiAgent } from './src/utils/Retriever.js';
import { recipes } from './src/data/KnowledgeBase.js';

console.log('Total Recipes Loaded:', recipes.length);
console.log('First Recipe:', recipes[0].title);


const queries = [
    'spicy chicken',
    'vegetarian dinner',
    'pasta',
    'something with beef',
    'how to cook steak'
];

console.log('--- Starting RAG Debug ---');

queries.forEach(q => {
    console.log(`\nQuery: "${q}"`);
    const result = aiAgent.search(q);
    if (result) {
        console.log(`Match Type: ${result.type}`);
        if (result.type === 'recipe') {
            console.log(`Recipe Found: ${result.data.title}`);
            console.log(`Score (lower is better): unk- hidden inside fuse`);
        } else {
            console.log(`Tip Found: ${result.data.topic}`);
        }
    } else {
        console.log('NO MATCH FOUND');
    }
});

console.log('\n--- End Debug ---');
