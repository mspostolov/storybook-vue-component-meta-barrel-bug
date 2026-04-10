# Storybook vue-component-meta barrel re-export bug

Minimal reproduction for a bug in `@storybook/vue3-vite` where the `vue-component-meta` plugin
generates `ReferenceError: Tab is not defined` when processing barrel files.

## Steps to reproduce

```bash
npm install
npm run storybook
```

Open browser console — you'll see:
```
Uncaught ReferenceError: Tab is not defined
```

## Root cause

The plugin's `transform` function uses `src.includes(name)` to check if an export name
belongs to the current file. This is a substring match — `"Tab"` matches inside `"./Tabs"` 
in `export * from './Tabs'`.

The plugin then appends `Tab.__docgenInfo = ...` to the barrel file, but `Tab` is not 
a local variable there (it's only re-exported via `export *`), causing the ReferenceError.

## Expected behavior

The plugin should use word-boundary matching instead of `src.includes()`, or verify that
the name exists as an actual local binding in the source.