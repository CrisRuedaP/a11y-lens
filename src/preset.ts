function managerEntries(entry: string[] = []) {
  return [...entry, require.resolve("./dist/manager")];
}

function previewAnnotations(entry: string[] = []) {
  return [...entry, require.resolve("./dist/preview")];
}

export { managerEntries, previewAnnotations };
