/// <reference types="nativewind/types" />

// task-467 (TypeScript 6, SDK 56 hop): side-effect imports are checked, so the global stylesheet import in app/_layout.tsx needs a module declaration.
declare module '*.css';
