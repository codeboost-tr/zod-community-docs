---
title: Refinements
description: Custom validation with z.refine and z.superRefine
---

## Basic Refine

Use `.refine()` to add custom validation logic:

```typescript
const PasswordSchema = z.string().refine(
  (val) => val.length >= 8 && /[A-Z]/.test(val),
  { message: "Password must be at least 8 characters with one uppercase letter" }
);
```

## Refine with Path

```typescript
z.string().refine((val) => val.length > 0, {
  message: "Required",
  path: ["name"],
});
```

## Super Refine

`.superRefine()` gives access to the full validation context including addIssue:

```typescript
const schema = z.object({
  password: z.string(),
  confirm: z.string(),
}).superRefine((data, ctx) => {
  if (data.password !== data.confirm) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Passwords must match",
      path: ["confirm"],
    });
  }
});
```

## Async Refinements

```typescript
const schema = z.string().refine(async (val) => {
  const exists = await checkUsername(val);
  return !exists;
}, "Username already taken");
```

Use `.safeParseAsync()` for async validation:

```typescript
const result = await schema.safeParseAsync("newuser");
```

## Multiple Refinements

```typescript
const schema = z.string()
  .refine((s) => s.length >= 3, "Too short")
  .refine((s) => s.length <= 50, "Too long")
  .refine((s) => /^[a-zA-Z]/.test(s), "Must start with a letter");
```
