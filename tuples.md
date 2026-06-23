---
title: Tuples
description: Tuple validation with Zod — fixed-length arrays with typed positions
---

## Basic Tuple

```typescript
z.tuple([z.string(), z.number()]);
// [string, number]
```

## Multi-element Tuples

```typescript
const Species = z.tuple([
  z.string(),  // name
  z.number(),  // population
  z.boolean(), // endangered
]);
// [string, number, boolean]
```

## Rest Elements

Use `.rest()` to add variadic elements after the fixed positions:

```typescript
z.tuple([z.string()]).rest(z.number());
// [string, ...number[]]
```

## Practical Example

```typescript
const CsvRow = z.tuple([
  z.string(),            // name
  z.number().int(),      // age
  z.string().email(),    // email
  z.boolean(),           // subscribed
]);

const row = CsvRow.parse(["Alice", 30, "alice@test.com", true]);
// Type: [string, number, string, boolean]
```
