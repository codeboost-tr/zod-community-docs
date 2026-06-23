---
title: Error Handling
description: Working with ZodError, formatting errors, and custom error messages
---

## ZodError Structure

When validation fails, Zod throws a `ZodError` with an `issues` array:

```typescript
const result = z.object({ age: z.number() }).safeParse({ age: "young" });
if (!result.success) {
  console.log(result.error.issues);
  // [{
  //   code: "invalid_type",
  //   expected: "number",
  //   received: "string",
  //   path: ["age"],
  //   message: "Expected number, received string"
  // }]
}
```

## Custom Error Messages

```typescript
z.string({ required_error: "Name is required", invalid_type_error: "Name must be a string" });
z.string().min(3, "Name must be at least 3 characters");
z.string().max(50, "Name must be at most 50 characters");
z.string().email("Invalid email address");
```

## Error Formatting

```typescript
const schema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  address: z.object({
    zip: z.string().length(5),
  }),
});

const result = schema.safeParse({ name: "A", email: "bad", address: { zip: "12" } });
if (!result.success) {
  console.log(result.error.format());
  // {
  //   _errors: [],
  //   name: { _errors: ["String must contain at least 3 character(s)"] },
  //   email: { _errors: ["Invalid email"] },
  //   address: { zip: { _errors: ["String must contain exactly 5 character(s)"] } }
  // }
}
```

## Flatten Errors

```typescript
const flat = result.error.flatten();
// { fieldErrors: { name: [...], email: [...] }, formErrors: [] }
```

## Issue Codes

```typescript
z.ZodIssueCode.invalid_type
z.ZodIssueCode.too_small
z.ZodIssueCode.too_big
z.ZodIssueCode.custom
// ... and more
```
