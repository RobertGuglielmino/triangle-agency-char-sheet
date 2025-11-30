import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),react(),highlightCharacterPlugin()],
})

function highlightCharacterPlugin() {
  return {
    name: 'highlight-character',
    transformIndexHtml(html: any) {
      const script = `
        <script>
          (function() {
            function highlightCharacter(char, color) {
              const walker = document.createTreeWalker(
                document.body,
                NodeFilter.SHOW_TEXT,
                null,
                false
              );

              const nodesToReplace = [];
              
              while (walker.nextNode()) {
                if (walker.currentNode.nodeValue.includes(char)) {
                  nodesToReplace.push(walker.currentNode);
                }
              }

              nodesToReplace.forEach(node => {
                const fragment = document.createDocumentFragment();
                const parts = node.nodeValue.split(char);
                
                parts.forEach((part, i) => {
                  fragment.appendChild(document.createTextNode(part));
                  if (i < parts.length - 1) {
                    const span = document.createElement('span');
                    span.style.color = color;
                    span.textContent = char;
                    fragment.appendChild(span);
                  }
                });
                
                node.parentNode.replaceChild(fragment, node);
              });
            }

            if (document.readyState === 'loading') {
              document.addEventListener('DOMContentLoaded', () => highlightCharacter('3', 'red'));
            } else {
              highlightCharacter('3', 'red');
            }
          })();
        </script>
      `;
      return html.replace('</body>', `${script}</body>`);
    }
  }
}