---
title: Transformations
description: Data transformation with z.transform and z.preprocess
---

## Transform

`.transform()` lets you modify the parsed value:

```typescript
const StringToNumber = z.string().transform((val) => val.length);
StringToNumber.parse("hello"); // 5

const TrimmedString = z.string().transform((val) => val.trim());
```

## Preprocess

`.preprocess()` transforms the input before validation:

```typescript
const NumberFromString = z.preprocess(
  (val) => Number(val),
  z.number()
);
NumberFromString.parse("42"); // 42
```

## Parse and Transform Together

```typescript
const PositiveNumber = z.number().positive().transform((n) => n * 100);
const schema = z.object({
  name: z.string().transform((s) => s.trim()),
  amount: PositiveNumber,
});
```

## Async Transform

```typescript
const schema = z.string().transform(async (val) => {
  const data = await fetch(`/api/lookup/${val}`);
  return data.json();
});
```

## Pipe

`.pipe()` chains schemas: validate with the first, then transform with the second:

```typescript
const schema = z.string().pipe(z.number());
// Validates string input, then transforms to number
```

## Effect

`.effect()` runs side effects during parsing:

```typescript
const schema = z.string().refine((s) => s.length > 0).effect((val) => {
  console.log(`Validated value: ${val}`);
});
```
