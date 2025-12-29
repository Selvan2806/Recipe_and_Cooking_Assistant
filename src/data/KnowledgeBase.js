export const recipes = [
    {
        id: 'rec_1',
        title: 'Spicy Thai Basil Chicken (Pad Krapow)',
        cuisine: 'Thai',
        difficulty: 'Easy',
        time: '20 mins',
        tags: ['spicy', 'chicken', 'dinner', 'quick'],
        ingredients: [
            '200g Chicken breast (minced)',
            '1 cup Holy basil leaves',
            '4 cloves Garlic (minced)',
            '5 Thai chili peppers',
            '1 tbsp Oyster sauce',
            '1 tbsp Soy sauce',
            '1 tsp Fish sauce'
        ],
        instructions: [
            'Fry garlic and chilies in oil until fragrant.',
            'Add minced chicken and stir-fry until cooked through.',
            'Season with oyster sauce, soy sauce, and fish sauce.',
            'Toss in basil leaves and remove from heat immediately.',
            'Serve over steamed jasmine rice with a fried egg.'
        ]
    },
    {
        id: 'rec_2',
        title: 'Creamy Mushroom Risotto',
        cuisine: 'Italian',
        difficulty: 'Medium',
        time: '45 mins',
        tags: ['vegetarian', 'dinner', 'comfort food', 'italian'],
        ingredients: [
            '1.5 cups Arborio rice',
            '500g Mixed mushrooms',
            '1L Vegetable broth (warm)',
            '1/2 cup White wine',
            '1 Onion (finely chopped)',
            '1/2 cup Parmesan cheese'
        ],
        instructions: [
            'Sauté mushrooms in butter until brown, then set aside.',
            'In the same pan, cook onion until translucent, then toast rice for 2 mins.',
            'Deglaze with white wine and stir until absorbed.',
            'Add broth one ladle at a time, stirring constantly until absorbed.',
            'Stir in cooked mushrooms and parmesan cheese before serving.'
        ]
    },
    {
        id: 'rec_3',
        title: 'Classic Smash Burger',
        cuisine: 'American',
        difficulty: 'Easy',
        time: '15 mins',
        tags: ['beef', 'dinner', 'quick', 'american'],
        ingredients: [
            '150g Ground beef (80/20 blend)',
            '1 Brioche bun',
            '1 slice American cheese',
            'Salt and pepper',
            'Pickles',
            'Burger sauce'
        ],
        instructions: [
            'Form beef into a loose ball and heat a cast-iron skillet.',
            'Smash the beef ball flat onto the hot skillet using a spatula.',
            'Season heavily with salt and pepper.',
            'Flip after a crust forms (approx 2 mins), add cheese, and cover to melt.',
            'Assemble on a toasted bun with sauce and pickles.'
        ]
    },
    {
        id: 'rec_4',
        title: 'Fresh Greek Salad',
        cuisine: 'Mediterranean',
        difficulty: 'Easy',
        time: '10 mins',
        tags: ['vegetarian', 'salad', 'healthy', 'lunch'],
        ingredients: [
            '2 Tomatoes (chopped)',
            '1 Cucumber (sliced)',
            '1/2 Red onion (thinly sliced)',
            '1 block Feta cheese',
            'Kalamata olives',
            'Oregano',
            'Olive oil'
        ],
        instructions: [
            'Combine tomatoes, cucumber, onion, and olives in a bowl.',
            'Place the block of feta on top.',
            'Drizzle generously with olive oil and sprinkle with dried oregano.',
            'Serve with crusty bread.'
        ]
    },
    {
        id: 'rec_5',
        title: 'Golden Tumeric Lentil Soup',
        cuisine: 'Indian Fusion',
        difficulty: 'Easy',
        time: '30 mins',
        tags: ['vegan', 'healthy', 'soup', 'comfort food'],
        ingredients: [
            '1 cup Red lentils',
            '1 can Coconut milk',
            '1 tbsp Turmeric powder',
            '1 tsp Cumin seeds',
            'Ginger and Garlic (minced)',
            'Spinach'
        ],
        instructions: [
            'Sauté ginger, garlic, and cumin in a pot.',
            'Add turmeric and lentils, stirring to coat.',
            'Add water/broth and simmer until lentils are soft (15 mins).',
            'Stir in coconut milk and spinach until wilted.'
        ]
    },
    {
        id: 'rec_6',
        title: 'Dal Tadka',
        cuisine: 'Indian',
        difficulty: 'Easy',
        time: '30 mins',
        tags: ['vegetarian', 'lentils', 'curry', 'indian', 'dinner'],
        ingredients: [
            '1 cup Toor Dal (pigeon peas)',
            '2 tbsp Ghee',
            '1 tsp Cumin seeds',
            '2 Dried red chilies',
            '1 Onion (chopped)',
            '1 Tomato (chopped)',
            'Garlic and Ginger',
            'Turmeric, Chili powder'
        ],
        instructions: [
            'Pressure cook dal with turmeric and salt until soft.',
            'Heat ghee in a pan, add cumin, red chilies, and garlic.',
            'Sauté onions until golden, then add tomatoes and spices.',
            'Pour the tempering (tadka) over the cooked dal.',
            'Garnish with coriander leaves.'
        ]
    },
    {
        id: 'rec_7',
        title: 'Dal Makhani',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '8 hours (soak) + 1 hour (cook)',
        tags: ['vegetarian', 'lentils', 'rich', 'dinner', 'indian'],
        ingredients: [
            '1 cup Whole Black Urad Dal',
            '1/4 cup Kidney beans (Rajma)',
            '3 tbsp Butter',
            '1/2 cup Fresh Cream',
            'Ginger-Garlic paste',
            'Tomato puree',
            'Garam Masala'
        ],
        instructions: [
            'Soak dal and beans overnight, then pressure cook until mushy.',
            'Sauté ginger-garlic paste in butter, add tomato puree and cook.',
            'Add the cooked dal and simmer on low heat for 45 mins.',
            'Stir in fresh cream and garam masala.',
            'Serve hot with naan or rice.'
        ]
    },
    {
        id: 'rec_8',
        title: 'Paneer Butter Masala',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '40 mins',
        tags: ['vegetarian', 'paneer', 'rich', 'dinner', 'indian'],
        ingredients: [
            '250g Paneer (cubed)',
            '2 Onions (paste)',
            '3 Tomatoes (puree)',
            '1/4 cup Cashew paste',
            '2 tbsp Butter',
            '1/2 cup Cream',
            'Kasuri Methi'
        ],
        instructions: [
            'Sauté onion paste in butter until golden.',
            'Add tomato puree and cook until oil separates.',
            'Stir in cashew paste and spices (red chili, garam masala).',
            'Add water and simmer to form a gravy.',
            'Add paneer cubes and finish with cream and crushed kasuri methi.'
        ]
    },
    {
        id: 'rec_9',
        title: 'Shahi Paneer',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '45 mins',
        tags: ['vegetarian', 'paneer', 'royal', 'dinner', 'indian'],
        ingredients: [
            '250g Paneer (cubed)',
            '1/2 cup Yogurt',
            '1/4 cup Cashew & Almond paste',
            'Saffron strands',
            'Cream',
            'Whole spices (cardamom, cloves)'
        ],
        instructions: [
            'Sauté whole spices in ghee.',
            'Add onion and ginger-garlic paste, cook well.',
            'Whisk yogurt with spices and add to the pan (low heat).',
            'Stir in nut paste and saffron milk.',
            'Simmer gravy, add paneer, and serve garnished with cream.'
        ]
    },
    {
        id: 'rec_10',
        title: 'Chole (Chickpea Curry)',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '8 hours (soak) + 40 mins',
        tags: ['vegan', 'chickpeas', 'spicy', 'dinner', 'indian'],
        ingredients: [
            '1 cup Chickpeas (soaked)',
            '2 Onions (finely chopped)',
            '2 Tomatoes (puree)',
            'Chole Masala powder',
            'Tea bags (for color)',
            'Ginger juliennes'
        ],
        instructions: [
            'Pressure cook chickpeas with tea bags for dark color.',
            'Sauté onions and spices (cumin, bay leaf) in oil.',
            'Add tomato puree and chole masala, cook until thick.',
            'Mix in cooked chickpeas and simmer.',
            'Garnish with ginger juliennes and coriander.'
        ]
    },
    {
        id: 'rec_11',
        title: 'Rajma (Kidney Bean Curry)',
        cuisine: 'Indian',
        difficulty: 'Easy',
        time: '8 hours (soak) + 40 mins',
        tags: ['vegetarian', 'beans', 'comfort food', 'indian', 'dinner'],
        ingredients: [
            '1 cup Kidney beans (Rajma)',
            '2 Onions (chopped)',
            '2 Tomatoes (puree)',
            'Ginger-Garlic paste',
            'Cumin, Coriander powder',
            'Garam Masala'
        ],
        instructions: [
            'Soak rajma overnight, pressure cook until soft.',
            'Sauté onions and ginger-garlic paste until golden brown.',
            'Add tomato puree and powdered spices.',
            'Combine masala with cooked beans and simmer to thicken gravy.',
            'Best served with steamed rice (Rajma Chawal).'
        ]
    },
    {
        id: 'rec_12',
        title: 'Baingan Bharta',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '30 mins',
        tags: ['vegan', 'eggplant', 'smoky', 'indian', 'dinner'],
        ingredients: [
            '1 Large Eggplant (Baingan)',
            '2 Onions (chopped)',
            '2 Tomatoes (chopped)',
            'Green chilies',
            'Garlic',
            'Mustard oil'
        ],
        instructions: [
            'Roast eggplant over open flame until skin is charred.',
            'Peel off the skin and mash the pulp.',
            'Heat mustard oil, sauté onions, green chilies, and garlic.',
            'Add tomatoes and cook until soft.',
            'Mix in mashed eggplant and cook for 5 mins.'
        ]
    },
    {
        id: 'rec_13',
        title: 'Aloo Gobi',
        cuisine: 'Indian',
        difficulty: 'Easy',
        time: '25 mins',
        tags: ['vegan', 'potato', 'cauliflower', 'dry curry', 'indian'],
        ingredients: [
            '1 Cauliflower (florets)',
            '2 Potatoes (cubed)',
            'Ginger (juliennes)',
            'Turmeric, Cumin seeds',
            'Green chilies',
            'Coriander leaves'
        ],
        instructions: [
            'Heat oil and crackle cumin seeds.',
            'Add potatoes and cauliflower florets.',
            'Sprinkle turmeric, salt, and chili powder.',
            'Cover and cook on low heat until softening (do not add water).',
            'Finish with fresh ginger and coriander.'
        ]
    },
    {
        id: 'rec_14',
        title: 'Palak Paneer',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '30 mins',
        tags: ['vegetarian', 'paneer', 'spinach', 'healthy', 'indian'],
        ingredients: [
            '250g Paneer (cubed)',
            '2 bunches Spinach (blanched)',
            '1 Onion (chopped)',
            'Garlic and Ginger',
            'Cream',
            'Cumin powder'
        ],
        instructions: [
            'Blanch spinach leaves and blend into a smooth green paste.',
            'Sauté garlic and onions in ghee.',
            'Add spinach puree and simmer for a few minutes.',
            'Add spices and splash of cream.',
            'Gently fold in paneer cubes.'
        ]
    },
    {
        id: 'rec_15',
        title: 'Veg Korma',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '35 mins',
        tags: ['vegetarian', 'mixed veg', 'mild', 'indian', 'dinner'],
        ingredients: [
            '1 cup Mixed Vegetables (carrots, peas, beans)',
            '1/2 cup Coconut milk',
            '1 Onion',
            'Cashew nuts',
            'Whole spices (cinnamon, cloves)',
            'Ginger-Garlic paste'
        ],
        instructions: [
            'Boil mixed vegetables until tender.',
            'Blend onion, cashews, and ginger-garlic into a paste.',
            'Cook the paste in oil with whole spices.',
            'Add cooked vegetables and coconut milk.',
            'Simmer until sauce thickens.'
        ]
    },
    {
        id: 'rec_16',
        title: 'Butter Chicken (Murgh Makhani)',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '45 mins',
        tags: ['chicken', 'rich', 'creamy', 'indian', 'dinner'],
        ingredients: [
            '500g Chicken thighs (boneless)',
            '1 cup Yogurt',
            '2 tbsp Butter',
            '1 cup Tomato puree',
            '1/2 cup Heavy cream',
            'Kashmiri Red Chili powder',
            'Kasuri Methi',
            'Ginger-Garlic paste'
        ],
        instructions: [
            'Marinate chicken in yogurt, chili powder, and ginger-garlic paste for 1 hour.',
            'Pan-fry or grill chicken pieces until charred.',
            'Heat butter, add tomato puree and cook until oil separates.',
            'Add cream, sugar, and kasuri methi to make a silky gravy.',
            'Toss in the grilled chicken and simmer for 5 mins.'
        ]
    },
    {
        id: 'rec_17',
        title: 'Chicken Tikka Masala',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '50 mins',
        tags: ['chicken', 'spicy', 'popular', 'indian', 'dinner'],
        ingredients: [
            '500g Chicken breast (cubed)',
            '1 cup Yogurt',
            '2 Onions (finely chopped)',
            '2 Tomatoes (puree)',
            '1 tbsp Garam Masala',
            '1 tsp Cumin powder',
            'Cream',
            'Coriander'
        ],
        instructions: [
            'Marinate chicken in spiced yogurt and grill until cooked.',
            'Sauté onions and spices in oil until browned.',
            'Add tomato puree and cook until thick.',
            'Stir in cream and add the grilled chicken tikka.',
            'Simmer and garnish with fresh coriander.'
        ]
    },
    {
        id: 'rec_18',
        title: 'Home-style Chicken Curry',
        cuisine: 'Indian',
        difficulty: 'Easy',
        time: '40 mins',
        tags: ['chicken', 'curry', 'comfort food', 'indian', 'dinner'],
        ingredients: [
            '1 kg Chicken (bone-in preferred)',
            '3 Onions (sliced)',
            '2 Tomatoes (chopped)',
            'Ginger-Garlic paste',
            'Turmeric, Coriander powder',
            'Whole spices (Bay leaf, Cinnamon)'
        ],
        instructions: [
            'Heat oil and crackle whole spices.',
            'Sauté onions until golden brown, then add ginger-garlic paste.',
            'Add chicken and sear on high heat.',
            'Add tomatoes and powdered spices, cook for 10 mins.',
            'Add water, cover, and cook until chicken is tender.'
        ]
    },
    {
        id: 'rec_19',
        title: 'Rogan Josh (Lamb Curry)',
        cuisine: 'Indian',
        difficulty: 'Hard',
        time: '1 hour 30 mins',
        tags: ['lamb', 'mutton', 'kashmiri', 'spicy', 'indian'],
        ingredients: [
            '500g Lamb/Mutton chunks',
            '1/2 cup Yogurt',
            'Mustard Oil',
            'Ratan Jot (for color)',
            'Kashmiri Chili powder',
            'Fennel powder (Saunf)',
            'Dry Ginger powder (Sonth)'
        ],
        instructions: [
            'Heat mustard oil to smoking point.',
            'Add meat and fry until browned.',
            'Add yogurt, chili powder, fennel, and ginger powder.',
            'Cook on low heat with a little water until meat is fork-tender.',
            'Finish with a pinch of garam masala.'
        ]
    },
    {
        id: 'rec_20',
        title: 'Fish Curry',
        cuisine: 'Indian',
        difficulty: 'Medium',
        time: '25 mins',
        tags: ['fish', 'seafood', 'tangy', 'indian', 'dinner'],
        ingredients: [
            '500g Fish fillets (Tilapia/Rohu)',
            '1/2 cup Coconut milk',
            'Tamarind paste',
            'Mustard seeds',
            'Curry leaves',
            'Turmeric, Chili powder'
        ],
        instructions: [
            'Marinate fish with turmeric and salt.',
            'Temper mustard seeds and curry leaves in oil.',
            'Add spices and tamarind water, bring to a boil.',
            'Gently slide in fish pieces and cook for 5-7 mins.',
            'Finish with coconut milk for richness.'
        ]
    },
    {
        id: 'rec_21',
        title: 'Chicken Chettinad',
        cuisine: 'South Indian',
        difficulty: 'Medium',
        time: '45 mins',
        tags: ['chicken', 'spicy', 'south indian', 'dinner'],
        ingredients: [
            '500g Chicken',
            'Fresh Coconut (grated)',
            'Dried Red Chilies',
            'Black Peppercorns',
            'Curry leaves',
            'Fennel seeds'
        ],
        instructions: [
            'Roast dry chilies, peppercorns, fennel, and coconut; blend into a paste.',
            'Sauté onions and curry leaves in oil.',
            'Add chicken and the ground masala paste.',
            'Cook until the chicken absorbs the flavors and is tender.',
            'Serve hot with rice or parotta.'
        ]
    },
    {
        id: 'rec_22',
        title: 'Mutton Biryani',
        cuisine: 'Indian',
        difficulty: 'Hard',
        time: '2 hours',
        tags: ['mutton', 'rice', 'royal', 'party', 'indian'],
        ingredients: [
            '500g Mutton (marinated)',
            '2 cups Basmati Rice (soaked)',
            'Fried Onions (Birista)',
            'Saffron milk',
            'Ghee',
            'Mint and Coriander leaves'
        ],
        instructions: [
            'Cook marinated mutton with spices until 80% done.',
            'Par-boil rice with whole spices.',
            'Layer mutton and rice in a heavy pot (Dum).',
            'Top with fried onions, ghee, mint, and saffron.',
            'Seal pot with dough and cook on low heat for 30 mins.'
        ]
    },
    {
        id: 'rec_23',
        title: 'Fish Fry',
        cuisine: 'Indian',
        difficulty: 'Easy',
        time: '20 mins',
        tags: ['fish', 'starter', 'spicy', 'fried', 'indian'],
        ingredients: [
            '500g Fish Steaks/Fillets',
            '1 tbsp Ginger-Garlic paste',
            '1 tbsp Red chili powder',
            '1/2 tsp Turmeric',
            'Lemon juice',
            'Rice flour (for crunch)'
        ],
        instructions: [
            'Mix spices, ginger-garlic paste, and lemon juice into a marinade.',
            'Coat fish pieces evenly and let rest for 15 mins.',
            'Dust with a little rice flour.',
            'Shallow fry in hot oil until crispy on both sides.',
            'Serve with onion rings and lemon wedges.'
        ]
    }
];

export const cookingTips = [
    {
        id: 'tip_1',
        topic: 'Pasta',
        content: 'Always save a cup of pasta water before draining. The starchy water helps emulsify your sauce for a glossy finish.'
    },
    {
        id: 'tip_2',
        topic: 'Steak',
        content: 'Let your steak rest for at least 5-10 minutes after cooking to allow the juices to redistribute throughout the meat.'
    },
    {
        id: 'tip_3',
        topic: 'Spices',
        content: 'Toast your whole spices in a dry pan for a few minutes before grinding them to release maximum flavor capabilities.'
    }
];
