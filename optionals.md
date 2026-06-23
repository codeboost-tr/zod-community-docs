---
title: Optional and Default Values
description: Making fields optional, nullable, or setting defaults in Zod
---

## Optional

```typescript
z.string().optional();
// string | undefined
```

## Nullable

```typescript
z.string().nullable();
// string | null
```

## Nullish

```typescript
z.string().nullish();
// string | null | undefined
```

## Default Values

```typescript
const schema = z.string().default("hello");
schema.parse(undefined); // "hello"
schema.parse("world");   // "world"

const config = z.object({
  page: z.number().default(1),
  limit: z.number().default(20),
  sort: z.string().default("created_at"),
});
```

## Brand Types

```typescript
const UserId = z.string().uuid().brand("UserId");
type UserId = z.infer<typeof UserId>;
// string & { __brand: "UserId" }
```

Brand types provide nominal typing at the type level without runtime overhead.

## Readonly

```typescript
const schema = z.object({ name: z.string() }).readonly();
// { readonly name: string }
```
