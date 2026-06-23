---
title: Enums
description: Enum validation in Zod — z.enum, z.nativeEnum
---

## Zod Enums

`z.enum()` creates a schema that validates against a set of string values:

```typescript
const Direction = z.enum(["North", "South", "East", "West"]);
type Direction = z.infer<typeof Direction>;
// "North" | "South" | "East" | "West"
```

## Enum Methods

```typescript
const Color = z.enum(["Red", "Green", "Blue"]);

Color.enum;        // { Red: "Red", Green: "Green", Blue: "Blue" }
Color.options;     // ["Red", "Green", "Blue"]

// Exclude some values
const WarmColors = Color.exclude(["Blue"]);

// Extract specific values
const PrimaryColors = Color.extract(["Red", "Blue"]);
```

## Native Enums

Wrap TypeScript or JavaScript enums:

```typescript
enum Status {
  Active = "active",
  Inactive = "inactive",
  Pending = "pending",
}

const StatusSchema = z.nativeEnum(Status);
```

## Numeric Enums

```typescript
enum HttpStatus {
  OK = 200,
  NotFound = 404,
  InternalError = 500,
}

const HttpSchema = z.nativeEnum(HttpStatus);
HttpSchema.parse(200); // ✅
HttpSchema.parse(404); // ✅
```
