import Fuse from 'fuse.js';
import { recipes, cookingTips } from '../data/KnowledgeBase.js';

class Retriever {
    constructor() {
        // Configure fuzzy search options
        this.recipeIndex = new Fuse(recipes, {
            keys: ['title', 'ingredients', 'tags', 'cuisine'],
            threshold: 0.6,
            includeScore: true,
            ignoreLocation: true,
            minMatchCharLength: 3
        });

        this.tipsIndex = new Fuse(cookingTips, {
            keys: ['topic', 'content'],
            threshold: 0.6,
            ignoreLocation: true
        });
    }

    search(query) {
        if (!query) return null;

        // Check for tips first if query implies a "how to" or specific technique
        const isTipRequest = query.toLowerCase().includes('how') || query.toLowerCase().includes('tip');

        if (isTipRequest) {
            const tipResults = this.tipsIndex.search(query);
            if (tipResults.length > 0) {
                return {
                    type: 'tip',
                    data: tipResults[0].item
                };
            }
        }

        // Default to recipe search
        const results = this.recipeIndex.search(query);

        if (results.length > 0) {
            // Return top match
            return {
                type: 'recipe',
                data: results[0].item,
                related: results.slice(1, 3).map(r => r.item)
            };
        }

        return null;
    }

    // Use OpenRouter LLM to generate a natural response
    async generateResponse(query, retrievalResult) {
        if (!retrievalResult) {
            return "I couldn't find a specific recipe for that in my cookbook, but I can help you brainstorm! What ingredients do you have?";
        }

        const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
        const contextData = JSON.stringify(retrievalResult.data);
        const contextType = retrievalResult.type;

        if (!apiKey) {
            console.warn("Missing API Key, using fallback.");
            return this.fallbackResponse(retrievalResult);
        }

        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "model": "deepseek/deepseek-chat", // Affordable and fast model
                    "messages": [
                        {
                            "role": "system",
                            "content": `You are a warm, professional Chef AI. You have searched your cookbook and found a relevant ${contextType}. 
                            Use the following JSON data to answer the user's request. 
                            If it's a recipe, briefly mention the key ingredients and cooking time, then ask if they want to see the steps.
                            Make it sound appetizing and helpful. Do not output JSON, just natural text.`
                        },
                        {
                            "role": "user",
                            "content": `User Query: "${query}"\n\nContext Data: ${contextData}`
                        }
                    ]
                })
            });

            const data = await response.json();
            if (data.choices && data.choices[0]) {
                return data.choices[0].message.content;
            } else {
                return this.fallbackResponse(retrievalResult);
            }

        } catch (error) {
            console.error("LLM Error:", error);
            return this.fallbackResponse(retrievalResult);
        }
    }

    fallbackResponse(retrievalResult) {
        if (retrievalResult.type === 'tip') {
            const tip = retrievalResult.data;
            return `Here is a pro tip for **${tip.topic}**: ${tip.content}`;
        }

        if (retrievalResult.type === 'recipe') {
            const recipe = retrievalResult.data;
            return `I found a delicious recipe for you: **${recipe.title}**. \n\nIt's a ${recipe.cuisine} dish that takes about ${recipe.time}. Would you like to see the full ingredients list?`;
        }
    }
}

export const aiAgent = new Retriever();
