// Barrel file — re-exports everything
// BUG: "Tab" is a substring of "./Tabs", causing vue-component-meta plugin
// to incorrectly append Tab.__docgenInfo to this file
export * from './Tabs'