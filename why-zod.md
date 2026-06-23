---
title: Why Zod
description: Understand the advantages of Zod over other validation libraries
---

Zod offers several advantages over alternatives like Yup, Joi, or io-ts:

## TypeScript Type Inference

The defining feature of Zod is that it infers the TypeScript type from your schema. No more manual type definitions:

```typescript
const Schema = z.object({
  id: z.string().uuid(),
  metadata: z.record(z.unknown()),
});
type Schema = z.infer<typeof Schema>;
// { id: string; metadata: Record<string, unknown> }
```

## Zero Dependencies

Zod has no runtime dependencies, which means faster installs and a smaller bundle size.

## Immutable API

All Zod methods return new schemas. The original schema is never mutated, making it safe to reuse and compose.

## Comprehensive Ecosystem

Zod integrates with many frameworks and tools: tRPC, React Hook Form, TanStack Form, Next.js, and more.

## Compare with Alternatives

| Feature | Zod | Yup | Joi |
|---------|-----|-----|-----|
| Type inference | Native | Partial | None |
| Bundle size | ~8KB | ~25KB | ~50KB |
| Dependencies | 0 | 3+ | 5+ |
| Async validation | Yes | Yes | Yes |
| Browser support | Yes | Yes | Limited |
