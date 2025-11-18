import { writeFileSync } from 'fs';

const start = 1;
const end = 5000;

// 產生 import 區塊
let importStr = '';
for (let i = start; i <= end; i++) {
  importStr += `import Button${i} from "./components/Button${i}.tsx";\n`;
}

// 產生 template 區塊（靜態 5000 個按鈕）
let buttonsStr = '';
for (let i = start; i <= end; i++) {
  buttonsStr += `    <Button${i}  />\n`;
}

// script 區塊
// const scriptBlock = `<script setup>
// import { ref } from "vue";
// ${importStr}
// defineProps({
//   msg: String,
// });
// const count = ref(0);
// </script>
// `;

// // template 和 style 區塊
// const templateAndStyle = `
// <template>
//   <h1>{{ msg }}</h1>

//   <div class="card">
//     <button type="button" @click="count++">count is {{ count }}</button>
//     <p>
//       Edit
//       <code>components/HelloWorld.vue</code> to test HMR
//     </p>
//   </div>

//   <div class="button-grid">
// ${buttonsStr}  </div>
// </template>

// <style scoped>
// .button-grid {
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 10px;
// }

// .button-item {
//   width: 100%;
// }
// </style>
// `;

const page = `
${importStr}

const HelloWorld = () => {
  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr',gap:'10px'}}>
     ${buttonsStr}
    </div>
  );
};
`;

writeFileSync('HelloWorld.tsx', page);

console.log('已產生靜態 5000 個按鈕的 HelloWorld.tsx');
