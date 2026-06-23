---
title: Booleans, Null, Undefined
description: Boolean, null, undefined, and void schemas in Zod
---

## Boolean

```typescript
z.boolean(); // validates true or false
```

## Null and Undefined

```typescript
z.null();     // only null
z.undefined(); // only undefined
z.void();     // accepts undefined or null
```

## Nullable and Optional

Make any schema accept null or undefined:

```typescript
z.string().nullable();   // string | null
z.string().optional();   // string | undefined
z.string().nullish();    // string | null | undefined
```

## Default Values

```typescript
z.string().default("hello");
z.number().default(0);
z.boolean().default(false);
```

The default is applied when the value is `undefined`:

```typescript
const schema = z.string().default("world");
schema.parse(undefined); // "world"
schema.parse("hello");   // "hello"
```

## Literals

```typescript
z.literal("hello"); // only "hello"
z.literal(42);      // only 42
z.literal(true);    // only true
```

Useful for discriminated unions and constant values.
