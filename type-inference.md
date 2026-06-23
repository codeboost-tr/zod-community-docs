---
title: Type Inference
description: Inferring TypeScript types from Zod schemas
---

## Basic Inference

```typescript
import { z } from "zod";

const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  age: z.number().positive().optional(),
});

type User = z.infer<typeof UserSchema>;
// { id: string; name: string; email: string; age?: number }
```

## Input and Output Types

```typescript
const TrimmedString = z.string().transform((s) => s.trim());

type Input = z.input<typeof TrimmedString>;   // string
type Output = z.output<typeof TrimmedString>;  // string
```

For most schemas, input and output are the same. They differ when `.transform()` or `.pipe()` is used.

## Using with Functions

```typescript
function saveUser(data: z.infer<typeof UserSchema>) {
  // data is fully typed
}

function createUser(): z.infer<typeof UserSchema> {
  return { id: crypto.randomUUID(), name: "Alice", email: "a@b.com" };
}
```

## Type Guards

```typescript
const isString = z.string();
const data: unknown = "hello";

if (isString.safeParse(data).success) {
  // data is now string
}
```

## Generic Components

```typescript
function createValidator<T extends z.ZodTypeAny>(schema: T) {
  return {
    parse: (data: unknown): z.infer<T> => schema.parse(data),
    safeParse: (data: unknown) => schema.safeParse(data),
  };
}

const validator = createValidator(z.string());
validator.parse("hello"); // typed as string
```
