---
title: Pipelines
description: Combining schemas with z.pipe for sequential validation and transformation
---

## Pipe Basics

`.pipe()` connects two schemas where the output of the first becomes the input of the second:

```typescript
const schema = z.string().pipe(z.number());
// 1. Validates input is a string
// 2. Transforms to number (via implicit coercion)
```

## Practical Pipe Patterns

```typescript
// String to trimmed string to array
const TagList = z
  .string()
  .transform((s) => s.split(","))
  .pipe(z.array(z.string().trim()));

TagList.parse("a, b, c"); // ["a", "b", "c"]
```

## Pipes with Objects

```typescript
const RawInput = z.object({
  createdAt: z.string().datetime(),
});

const Processed = z.object({
  createdAt: z.date(),
});

const schema = RawInput.pipe(Processed);
```

## Why Use Pipe

Pipes are useful when you want to:
1. Validate the raw input format first
2. Then validate the transformed shape
3. Get errors at the right stage

Without pipe, you can only transform in `.transform()`. With pipe, both stages get full validation.
