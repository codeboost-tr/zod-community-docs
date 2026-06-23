---
title: Custom and Effects
description: Custom schemas, effects, and special types in Zod
---

## Custom Schema

`z.custom()` creates a schema with a custom validation function:

```typescript
const PositiveOddNumber = z.custom<number>((val) => {
  return typeof val === "number" && val > 0 && val % 2 === 1;
}, "Must be a positive odd number");
```

## Any and Unknown

```typescript
z.any();     // accepts any value (no validation)
z.unknown(); // accepts any value (but type is unknown)
```

Use `z.unknown()` when you need to validate the shape later.

## Never

```typescript
z.never(); // never accepts any value
```

Useful for exhaustive checks in discriminated unions.

## Void

```typescript
z.void(); // accepts undefined or null
```

## Promise

```typescript
z.promise(z.string()); // validates a Promise<string>
```

## Function

```typescript
const MyFunction = z.function()
  .args(z.string(), z.number())
  .returns(z.boolean());
// Validates function arguments and return type
```

## Lazy

For recursive schemas:

```typescript
type Category = {
  name: string;
  children: Category[];
};

const CategorySchema: z.ZodType<Category> = z.lazy(() =>
  z.object({
    name: z.string(),
    children: z.array(CategorySchema),
  })
);
```
