---
title: Parsing and Validation
description: Parse, safeParse, parseAsync, and validation strategies in Zod
---

## Parse

Throws `ZodError` on failure:

```typescript
const schema = z.string().email();
schema.parse("not-an-email");
// throws: ZodError
```

## Safe Parse

Returns a discriminated union result:

```typescript
const result = schema.safeParse("test@example.com");
if (result.success) {
  console.log(result.data); // string
} else {
  console.log(result.error); // ZodError
}
```

## Async Parse

```typescript
const schema = z.string().refine(async (s) => {
  return db.checkUnique(s);
});

await schema.parseAsync("test");
const result = await schema.safeParseAsync("test");
```

## Non-strict Parsing

```typescript
// Strip unknown keys (default)
z.object({ name: z.string() }).parse({ name: "Alice", extra: true });
// { name: "Alice" }

// Passthrough unknown keys
z.object({ name: z.string() }).passthrough().parse({ name: "Alice", extra: true });
// { name: "Alice", extra: true }
```

## Error Handling

```typescript
try {
  schema.parse(data);
} catch (e) {
  if (e instanceof z.ZodError) {
    console.log(e.issues);
    // [{ code: 'invalid_type', expected: 'string', received: 'number', path: ['email'] }]
  }
}
```
