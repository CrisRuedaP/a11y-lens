export function getStoryElement(): Element | null {
  const iframe = document.querySelector<HTMLIFrameElement>(
    'iframe[id="storybook-preview-iframe"]'
  );
  if (!iframe?.contentDocument) return null;
  return iframe.contentDocument.querySelector("#storybook-root") ?? null;
}
