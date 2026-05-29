import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../src/models/userModel.js';
import Blog from '../src/models/blogModel.js';
import connectDB from '../src/config/db.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const run = async () => {
  await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/mern_blog');
  console.log('Seeding data...');
  await User.deleteMany({});
  await Blog.deleteMany({});

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('password', salt);

  const user = await User.create({ name: 'Alice', username: 'alice', email: 'alice@example.com', passwordHash: hash });
  const user2 = await User.create({ name: 'Bob', username: 'bob', email: 'bob@example.com', passwordHash: hash });

  await Blog.create({ author: user._id, title: 'Welcome to The Thought Nest', slug: 'welcome-to-the-thought-nest', description: 'Intro post', content: '# Hello\nThis is a seed blog.', status: 'published', readingTime: 1, tags: ['intro'], categories: ['Web Development'] });

  await Blog.create({
    author: user._id,
    title: 'Deep Dive into React Hooks',
    slug: 'deep-dive-into-react-hooks',
    description: 'An in-depth guide to React Hooks with examples and patterns.',
    content: `# Deep Dive into React Hooks

React Hooks let you use state and other React features without writing a class. In this article we cover:

- useState and lazy initializers
- useEffect for side effects and cleanup
- useMemo and useCallback for performance
- building custom hooks to encapsulate logic

## useState

Use \`useState(initial)\` to add state to function components. When initializing expensive values, prefer lazy initializers:

\`\`\`js
const [value, setValue] = useState(() => computeInitial());
\`\`\`

## useEffect

Effects run after render. Always clean up subscriptions to avoid leaks:

\`\`\`js
useEffect(() => {
  const id = subscribe();
  return () => unsubscribe(id);
}, []);
\`\`\`

## Custom hooks

Extract reusable logic into custom hooks like \`useAuth()\` or \`useFetch()\` to keep components thin.
`,
    status: 'published',
    readingTime: 6,
    tags: ['react', 'hooks', 'frontend'],
    categories: ['Web Development']
  });

  await Blog.create({
    author: user2._id,
    title: 'Productivity Habits for Developers',
    slug: 'productivity-habits-for-developers',
    description: 'Practical daily habits to improve focus and output.',
    content: `# Productivity Habits for Developers

Good habits compound. This post shares routines that help maintain focus and ship features reliably.

## Morning Routine

- Review priorities
- Do a short planning session (15 minutes)

## Deep Work Blocks

Block 60–90 minute uninterrupted sessions for complex tasks. Turn off notifications and use a simple timer.

## Code Reviews and Small PRs

Prefer smaller pull requests to reduce review friction and get faster feedback.
`,
    status: 'published',
    readingTime: 4,
    tags: ['productivity', 'career'],
    categories: ['Career & Growth']
  });

  await Blog.create({
    author: user._id,
    title: 'Scaling Node.js APIs: Tips and Patterns',
    slug: 'scaling-nodejs-apis',
    description: 'Strategies to scale Node.js backends for higher throughput.',
    content: `# Scaling Node.js APIs: Tips and Patterns

When traffic grows, consider these approaches:

- Use clustering or a process manager (PM2) to use multiple CPU cores.
- Add caching (Redis) for expensive queries.
- Apply rate limiting and circuit breakers to protect downstream services.

## Observability

Instrument code with structured logs and metrics; collect traces for slow endpoints.
`,
    status: 'published',
    readingTime: 5,
    tags: ['nodejs', 'backend', 'scaling'],
    categories: ['Web Development']
  });

  console.log('Seed complete');
  process.exit(0);
};

run().catch((err) => { console.error(err); process.exit(1); });
