---
title: Introduction
description: What is Zod and how to get started with TypeScript-first schema validation
---

Zod is a TypeScript-first schema declaration and validation library. It lets you define schemas for your data structures and validate that data conforms to those schemas at runtime. Unlike class-based validators, Zod infers the static TypeScript type from your schema, so you never have to duplicate type definitions.

## Features

- TypeScript-first with full type inference
- Zero dependencies
- Works in Node.js, Deno, Bun, and browsers
- Immutable method chaining
- Comprehensive error handling
- Support for async validation

## Installation

```bash
npm install zod
```

## Quick Example

```typescript
import { z } from "zod";

const UserSchema = z.object({
  name: z.string(),
  age: z.number().positive(),
  email: z.string().email(),
});

const result = UserSchema.parse({
  name: "Alice",
  age: 30,
  email: "alice@example.com",
});
// Inferred type: { name: string; age: number; email: string }
```

Zod validates at runtime and infers the TypeScript type automatically. If the data doesn't match, Zod throws a detailed `ZodError`.
