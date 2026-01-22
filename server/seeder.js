const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const Module = require('./models/Module.js');
const connectDB = require('./config/db.js');

dotenv.config();
connectDB();

const modulesData = [
    {
        title: 'Basic Alphabets',
        description: 'Learn the fundamental alphabets of the English language. This module covers A-Z with pronunciation.',
        level: 'beginner',
        language: 'English',
        thumbnail: 'https://via.placeholder.com/150',
        lessons: [
            {
                title: 'Letter A',
                content: 'A is for Apple. An apple is a red fruit. Say "Apple".',
                type: 'audio',
                order: 1
            },
            {
                title: 'Letter B',
                content: 'B is for Ball. A ball is round. Say "Ball".',
                type: 'audio',
                order: 2
            },
            {
                title: 'Letter C',
                content: 'C is for Cat. A cat says meow. Say "Cat".',
                type: 'audio',
                order: 3
            },
            {
                title: 'Letter D',
                content: 'D is for Dog. A dog barks. Say "Dog".',
                type: 'audio',
                order: 4
            }
        ]
    },
    {
        title: 'Daily Greetings',
        description: 'Learn how to greet people nicely in English. essential for daily social interaction.',
        level: 'beginner',
        language: 'English',
        thumbnail: 'https://via.placeholder.com/150',
        lessons: [
            {
                title: 'Good Morning',
                content: 'Say "Good Morning" when you wake up or meet someone before 12 PM.',
                type: 'audio',
                order: 1
            },
            {
                title: 'Good Afternoon',
                content: 'Say "Good Afternoon" when you meet someone between 12 PM and 5 PM.',
                type: 'audio',
                order: 2
            },
            {
                title: 'Good Evening',
                content: 'Say "Good Evening" when you meet someone after 5 PM.',
                type: 'audio',
                order: 3
            },
            {
                title: 'Thank You',
                content: 'Say "Thank you" when someone helps you. It is polite.',
                type: 'audio',
                order: 4
            }
        ]
    },
    {
        title: 'Basic Counting',
        description: 'Learn to count from 1 to 20. Essential for shopping and trade.',
        level: 'beginner',
        language: 'English',
        lessons: [
            {
                title: 'Numbers 1-5',
                content: 'One. Two. Three. Four. Five.',
                type: 'interactive',
                order: 1
            },
            {
                title: 'Numbers 6-10',
                content: 'Six. Seven. Eight. Nine. Ten.',
                type: 'interactive',
                order: 2
            },
            {
                title: 'Numbers 11-20',
                content: 'Eleven. Twelve. Thirteen. Fourteen. Fifteen. Sixteen. Seventeen. Eighteen. Nineteen. Twenty.',
                type: 'interactive',
                order: 3
            }
        ]
    },
    {
        title: 'Emergency Words',
        description: 'Critical words you need to know for safety and emergencies.',
        level: 'intermediate',
        language: 'English',
        lessons: [
            {
                title: 'Help',
                content: 'If you are in danger, shout "Help!".',
                type: 'audio',
                order: 1
            },
            {
                title: 'Stop',
                content: 'The word "Stop" means do not move. It is often on a red octagonal sign.',
                type: 'audio',
                order: 2
            },
            {
                title: 'Danger',
                content: 'Danger means it is not safe. Stay away.',
                type: 'audio',
                order: 3
            },
            {
                title: 'Exit',
                content: 'Exit means the way out. Look for the green sign.',
                type: 'audio',
                order: 4
            }
        ]
    },
    {
        title: 'At the Market',
        description: 'Learn how to ask for prices and buy food items.',
        level: 'intermediate',
        language: 'English',
        lessons: [
            {
                title: 'Asking Price',
                content: 'To know the cost, ask: "How much is this?"',
                type: 'audio',
                order: 1
            },
            {
                title: 'Vegetables',
                content: 'Potato, Onion, Tomato, Spinach.',
                type: 'audio',
                order: 2
            },
            {
                title: 'Fruits',
                content: 'Banana, Mango, Orange, Grapes.',
                type: 'audio',
                order: 3
            }
        ]
    },
    {
        title: 'Reading Signs',
        description: 'Understand common public signs for navigation.',
        level: 'beginner',
        language: 'English',
        lessons: [
            {
                title: 'Toilet / Restroom',
                content: 'Look for signs that say Men, Women, or a picture of a person.',
                type: 'audio',
                order: 1
            },
            {
                title: 'Open and Closed',
                content: 'Open means you can go in. Closed means you cannot.',
                type: 'audio',
                order: 2
            }
        ]
    },
    {
        title: 'Practice Quiz',
        description: 'Test what you have learned about greetings and numbers.',
        level: 'beginner',
        language: 'English',
        lessons: [
            {
                title: 'Question 1',
                content: 'What do you say in the morning?',
                type: 'quiz',
                order: 1,
                options: ['Good Night', 'Good Morning', 'Good Bye'],
                correctAnswer: 'Good Morning'
            },
            {
                title: 'Question 2',
                content: 'Which number comes after One?',
                type: 'quiz',
                order: 2,
                options: ['Five', 'Ten', 'Two'],
                correctAnswer: 'Two'
            },
            {
                title: 'Question 3',
                content: 'What animal says "Meow"?',
                type: 'quiz',
                order: 3,
                options: ['Dog', 'Cat', 'Dinosaur'],
                correctAnswer: 'Cat'
            }
        ]
    }
];

const importData = async () => {
    try {
        await Module.deleteMany(); // Clear existing modules to avoid duplicates

        await Module.insertMany(modulesData);

        console.log('Data Imported Successfully!'.green.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Module.deleteMany();

        console.log('Data Destroyed!'.red.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
