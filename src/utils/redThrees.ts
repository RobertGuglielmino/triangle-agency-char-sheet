// src/utils/redThree.ts
export function makeThreesRed(rootElement: HTMLElement = document.body) {
  const walker = document.createTreeWalker(
    rootElement,
    NodeFilter.SHOW_TEXT,
    null
  );

  const nodesToProcess: { node: Text; text: string }[] = [];

  // Collect all text nodes first to avoid modifying while traversing
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const textNode = node as Text;
    if (textNode.textContent?.includes('3')) {
      nodesToProcess.push({ node: textNode, text: textNode.textContent });
    }
  }

  // Process collected nodes
  nodesToProcess.forEach(({ node, text }) => {
    if (!text.includes('3')) return;

    const fragment = document.createDocumentFragment();
    const parts = text.split('3');

    parts.forEach((part, index) => {
      if (part) fragment.appendChild(document.createTextNode(part));
      
      if (index < parts.length - 1) {
        const span = document.createElement('span');
        span.className = 'text-red-500'; // Tailwind class
        span.textContent = '3';
        fragment.appendChild(span);
      }
    });

    node.parentNode?.replaceChild(fragment, node);
  });
}