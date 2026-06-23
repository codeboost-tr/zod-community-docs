---
title: Unions and Discriminated Unions
description: Union types in Zod — z.union, z.discriminatedUnion
---

## Basic Union

`z.union()` accepts an array of schemas and validates if the input matches any of them:

```typescript
const StringOrNumber = z.union([z.string(), z.number()]);
// string | number
```

## Complex Unions

```typescript
const PaymentMethod = z.union([
  z.object({ type: z.literal("card"), number: z.string() }),
  z.object({ type: z.literal("bank"), iban: z.string() }),
  z.object({ type: z.literal("crypto"), address: z.string() }),
]);
```

## Discriminated Unions

For better performance and error messages, use `z.discriminatedUnion()` with a common key:

```typescript
const ApiResult = z.discriminatedUnion("status", [
  z.object({ status: z.literal("success"), data: z.unknown() }),
  z.object({ status: z.literal("error"), message: z.string() }),
  z.object({ status: z.literal("loading") }),
]);
```

Discriminated unions are faster because Zod checks the discriminator key first, then only validates against the matching schema.

## Optional and Nullable Unions

```typescript
z.union([z.string(), z.null()]);      // string | null
z.union([z.string(), z.undefined()]); // string | undefined
```

These are equivalent to `.nullable()` and `.optional()`.
