---
title: Dates and Literals
description: Date validation and literal types in Zod
---

## Date

```typescript
z.date(); // validates Date objects
```

## Date Refinements

```typescript
z.date().min(new Date("2020-01-01")); // minimum date
z.date().max(new Date("2030-12-31")); // maximum date
```

## Preprocess Dates

Use `z.preprocess` to parse date strings into Date objects:

```typescript
const DateSchema = z.preprocess((arg) => {
  if (typeof arg === "string" || arg instanceof Date) {
    return new Date(arg);
  }
  return arg;
}, z.date());
```

## Literal Types

```typescript
z.literal("active");
z.literal(42);
z.literal(true);
z.literal(null);
```

Literal schemas are especially useful in discriminated unions:

```typescript
const SuccessResponse = z.object({
  status: z.literal("success"),
  data: z.unknown(),
});

const ErrorResponse = z.object({
  status: z.literal("error"),
  message: z.string(),
});
```
