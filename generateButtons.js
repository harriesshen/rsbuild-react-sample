import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const componentsDir = join(__dirname, 'src', 'components');

if (!existsSync(componentsDir)) {
  mkdirSync(componentsDir, { recursive: true });
}

for (let i = 1; i <= 5000; i++) {
  const componentName = `Button${i}`;
  const filePath = join(componentsDir, `${componentName}.tsx`);
  //   const content = `
  //         <template>
  //             <button class="button">${componentName}</button>
  //         </template>

  //         <script>
  //             export default {
  //               name: "${componentName}",
  //             };
  //         </script>
  //         <style scoped>
  //             .button {
  //               width: 100%;
  //               padding: 10px;
  //               font-size: 16px;
  //               text-align: center;
  //             }
  //         </style>
  //     `;

  const content2 = `
    export default function ButtonSample() {
        return (
            <button
                style={{
                    width: '100%',
                    padding: '10px',
                    fontSize: '16px',
                    textAlign: 'center',
                }}
            >
                buttonName
            </button>
        );
    }
    `;
  writeFileSync(filePath, content2.trim());
}
console.log('5000 button components generated successfully!');
