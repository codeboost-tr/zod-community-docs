---
title: Records and Maps
description: Record, map, and set validation in Zod
---

## Records

`z.record()` validates objects with unknown keys and a uniform value type:

```typescript
z.record(z.number());
// { [key: string]: number }

z.record(z.string(), z.number());
// { [key: string]: number } with validated keys
```

## Record Examples

```typescript
const UserScores = z.record(z.string(), z.number().min(0).max(100));
// { [key: string]: number } where values are 0-100

const Metadata = z.record(z.unknown());
// { [key: string]: unknown }
```

## Maps

```typescript
z.map(z.string(), z.number());
// Map<string, number>
```

## Sets

```typescript
z.set(z.string());
// Set<string>

z.set(z.number().int().positive());
// Set<number> with positive integers only
```

## Combining with Objects

```typescript
const Config = z.object({
  features: z.record(z.boolean()),
  tags: z.set(z.string()),
  metrics: z.map(z.string(), z.number()),
});
```

Maps and Sets are validated by checking every element, ensuring type safety for collection-heavy data structures.
