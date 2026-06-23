---
title: Arrays
description: Array validation with Zod — min, max, nonempty, element validation
---

## Basic Array

```typescript
z.array(z.string()); // string[]
z.array(z.number()); // number[]
```

## Array Constraints

```typescript
z.array(z.string()).min(1);       // at least 1 element
z.array(z.string()).max(10);      // at most 10 elements
z.array(z.string()).length(5);    // exactly 5 elements
z.array(z.string()).nonempty();   // at least 1 element
```

## Nested Arrays

```typescript
z.array(z.array(z.number())); // number[][]
z.array(z.object({ id: z.string(), value: z.number() }));
```

## Sets

```typescript
z.set(z.string());         // Set<string>
z.set(z.number()).min(1);  // Set<number> with min size
z.set(z.number()).max(10); // Set<number> with max size
```

## Maps

```typescript
z.map(z.string(), z.number()); // Map<string, number>
z.map(z.string(), z.any());    // Map<string, any>
```

## Promise

```typescript
z.promise(z.string()); // Promise<string>
z.promise(z.number()); // Promise<number>
```
