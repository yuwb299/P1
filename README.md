# P1

A TypeScript agent framework inspired by OpenClaw.

## Structure

```
P1/
├── src/
│   ├── core/          # Core framework
│   │   ├── agent.ts   # Agent orchestration
│   │   ├── tool.ts    # Tool registry & execution
│   │   ├── session.ts # Session management
│   │   └── config.ts  # Configuration
│   ├── tools/         # Built-in tools
│   ├── providers/     # LLM providers
│   ├── skills/        # Agent skills
│   └── index.ts       # Entry point
├── dist/              # Compiled output
├── tests/             # Test files
└── docs/              # Documentation
```

## Getting Started

```bash
npm install
npm run dev
```

## License

MIT
