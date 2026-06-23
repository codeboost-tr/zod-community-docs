---
title: Basic Usage
description: Learn the fundamentals of creating and using Zod schemas
---

## Creating Schemas

Every Zod schema starts with a factory method from the `z` object:

```typescript
import { z } from "zod";

const stringSchema = z.string();
const numberSchema = z.number();
const booleanSchema = z.boolean();
```

## Validating Data

Use `.parse()` to validate data. It throws if validation fails:

```typescript
try {
  const val = z.string().parse("hello");
} catch (e) {
  if (e instanceof z.ZodError) {
    console.log(e.errors);
  }
}
```

## Safe Parsing

Use `.safeParse()` to avoid exceptions:

```typescript
const result = z.string().safeParse(42);
if (result.success) {
  console.log(result.data); // string
} else {
  console.log(result.error); // ZodError
}
```

## Inferring Types

Extract the TypeScript type from any schema:

```typescript
const Schema = z.object({ name: z.string() });
type SchemaType = z.infer<typeof Schema>;
// { name: string }
```

## Method Chaining

All Zod methods return a new schema, enabling chainable validation:

```typescript
const schema = z.string().min(3).max(50).email();
```
