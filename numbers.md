---
title: Numbers
description: Number validation with Zod — ranges, integers, multiples, and more
---

The `z.number()` schema validates numeric values with various constraints.

## Basic Number

```typescript
z.number(); // any finite number
z.number().int(); // integer only
z.number().finite(); // finite (non-infinite)
```

## Range Constraints

```typescript
z.number().min(0); // minimum 0
z.number().max(100); // maximum 100
z.number().positive(); // > 0
z.number().nonnegative(); // >= 0
z.number().negative(); // < 0
z.number().nonpositive(); // <= 0
z.number().multipleOf(5); // must be multiple of 5
```

## NaN and Infinity

By default, `z.number()` rejects `NaN` and `Infinity`. Use `z.number().finite()` explicitly if needed.

```typescript
z.number().safeParse(NaN); // { success: false }
z.number().safeParse(Infinity); // { success: false }
```

## Comparing Numbers

```typescript
z.number().gte(10); // >= 10
z.number().lte(50); // <= 50
z.number().lt(100); // < 100
z.number().gt(0);   // > 0
```

## BigDecimal

Zod also supports bigint for large integer values:

```typescript
z.bigint(); // validates bigint values
z.bigint().positive();
z.bigint().multipleOf(2n);
```
