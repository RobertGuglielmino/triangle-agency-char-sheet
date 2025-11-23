import React from 'react';

/**
 * Recursively processes React children to find and highlight all "3" characters
 */
function processTextNodes(children: React.ReactNode): React.ReactNode {
  return React.Children.map(children, (child) => {
    // Handle string/number children (text nodes)
    if (typeof child === 'string' || typeof child === 'number') {
      const text = String(child);
      
      // If no "3" found, return as-is
      if (!text.includes('3')) {
        return child;
      }

      // Split and wrap each "3" in a red span
      const parts: React.ReactNode[] = [];
      let lastIndex = 0;

      for (let i = 0; i < text.length; i++) {
        if (text[i] === '3') {
          // Add text before the "3"
          if (i > lastIndex) {
            parts.push(text.slice(lastIndex, i));
          }
          // Add the "3" wrapped in red span
          parts.push(
            <span key={`three-${i}`} className="text-red-500">
              3
            </span>
          );
          lastIndex = i + 1;
        }
      }

      // Add remaining text after last "3"
      if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
      }

      return <>{parts}</>;
    }

    // Handle React elements
    if (React.isValidElement(child)) {
      const element = child as React.ReactElement<any>;
      
      // Don't process certain elements (script, style, etc.)
      if (
        typeof element.type === 'string' &&
        ['script', 'style', 'noscript'].includes(element.type)
      ) {
        return child;
      }

      // If element has children, recursively process them
      if (element.props && element.props.children) {
        return React.cloneElement(element, {
          ...element.props,
          children: processTextNodes(element.props.children),
        });
      }
    }

    // Return other types as-is (null, undefined, boolean, etc.)
    return child;
  });
}

/**
 * Global text post-processor component
 * Wrap your entire app with this to automatically highlight all "3" characters
 */
interface TextPostProcessorProps {
  children: React.ReactNode;
}

export const TextPostProcessor: React.FC<TextPostProcessorProps> = ({ children }) => {
  return <>{processTextNodes(children)}</>;
};

export default TextPostProcessor;