# Frontend TypeScript Cleanup Assessment

This repository contains my solution for the TypeScript cleanup task shared for the **Frontend Developer Internship (Remote)** assessment.

The goal of the exercise was to review the provided file, identify typing and API-related issues, and refactor it into a cleaner, safer, and more maintainable version.

## What I Reviewed

The provided file mixed domain models, API response assumptions, and business logic in a way that made the code harder to trust and maintain. While reading through it, I focused on:

- correctness of type definitions
- consistency between local application types and remote API data
- unsafe or overly broad typings
- clarity of helper and business-logic functions
- handling of optional or missing fields

## Issues Identified

Some of the main issues I looked for were:

- loose or unsafe typing, especially around API responses
- inconsistent naming between external API fields and internal app models
- use of broad utility types that could allow invalid update payloads
- missing safeguards for fields not guaranteed by the API
- places where the declared return types could drift from the actual data shape
- readability issues that made the file harder to extend confidently

## Cleanup Approach

My approach was to keep the file simple while improving type safety and readability:

- clarified the core entity types and shared utility types
- normalized API data into local application models where field names differed
- reduced unsafe typing and improved function signatures
- handled missing fields with sensible fallbacks instead of assuming they always exist
- kept the helpers generic where it improved reuse, such as pagination
- preserved the original intent of the file while making the flow easier to follow

## Notes and Assumptions

- The mock API used in the file does not expose every field required by the local domain types, so some values need to be derived or defaulted during mapping.
- A few parts of the original code suggest application-specific behavior on top of placeholder API data, so I treated those sections as normalization logic rather than direct one-to-one API typing.
- I kept the overall structure familiar instead of overengineering the solution.

## Files

- `messy-types.ts` contains the cleaned-up TypeScript types and API logic.
- `README.md` summarizes the review process, issues identified, and cleanup approach.

## Closing Note

This task was a good exercise in balancing practical API integration with strong TypeScript fundamentals. My focus was not only to make the file "pass" type checks, but also to make it easier for another developer to understand, extend, and trust.
