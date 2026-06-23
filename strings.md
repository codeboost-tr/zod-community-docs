---
title: Strings
description: String validation with Zod — length, patterns, emails, URLs, and more
---

The `z.string()` schema validates string values with a rich set of refinement methods.

## Basic String

```typescript
z.string(); // accepts any string
z.string().min(3); // minimum 3 characters
z.string().max(100); // maximum 100 characters
z.string().length(10); // exact length of 10
z.string().nonempty(); // must not be empty
```

## Pattern Matching

```typescript
z.string().regex(/^[a-z]+$/); // custom regex pattern
z.string().includes("foo"); // must include substring
z.string().startsWith("https://"); // must start with prefix
z.string().endsWith(".pdf"); // must end with suffix
```

## Email and URLs

```typescript
z.string().email(); // valid email address
z.string().url(); // valid URL
```

## UUIDs and Identifiers

```typescript
z.string().uuid(); // UUID v4 format
z.string().cuid(); // CUID format
z.string().ulid(); // ULID format
```

## Datetime

```typescript
z.string().datetime(); // ISO 8601 datetime
z.string().datetime({ offset: true }); // with timezone offset
z.string().ip(); // IP address (v4 or v6)
z.string().ip({ version: "v4" }); // specific IP version
```

## Trim and Case

```typescript
z.string().trim(); // trim whitespace
z.string().toLowerCase(); // convert to lowercase
z.string().toUpperCase(); // convert to uppercase
```
