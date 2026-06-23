---
title: Objects
description: Object schema validation with Zod — shapes, nesting, partial, pick, omit
---

## Basic Object

```typescript
const User = z.object({
  name: z.string(),
  age: z.number().positive(),
});
```

## Nested Objects

```typescript
const Profile = z.object({
  user: z.object({
    name: z.string(),
    address: z.object({
      street: z.string(),
      city: z.string(),
      zip: z.string().length(5),
    }),
  }),
});
```

## Merging Objects

```typescript
const NameFields = z.object({ firstName: z.string(), lastName: z.string() });
const AgeField = z.object({ age: z.number() });

const Person = NameFields.merge(AgeField);
```

## Partial, Required, Pick, Omit

```typescript
const User = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  age: z.number().optional(),
});

const PartialUser = User.partial();          // all fields optional
const HasName = User.pick({ name: true });   // only name
const NoId = User.omit({ id: true });        // everything except id
const RequiredFields = User.required();      // all fields required
```

## Passthrough and Strict

```typescript
z.object({ name: z.string() }).passthrough(); // allows extra keys
z.object({ name: z.string() }).strict();      // rejects extra keys
z.object({ name: z.string() }).strip();       // strips extra keys (default)
```

## Catchall

```typescript
z.object({ name: z.string() }).catchall(z.string());
// { name: string, [key: string]: string }
```
