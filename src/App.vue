<script setup lang="ts">
import ASCIIGlitchLink from './components/ASCIIGlitchLink.vue'

const books = [
  // Query 当前 token 的表示，Key/Value 是所有 token 的索引和内容
  { ariaLabel: 'Query represents the current token. Key and Value index all tokens.', text: 'Query represents the current token. Key and Value index all tokens.' },
  // 点积衡量方向一致性，对齐的向量点积更大
  { ariaLabel: 'Dot product measures alignment. Aligned vectors produce larger values.', text: 'Dot product measures alignment. Aligned vectors produce larger values.' },
  // softmax 将点积转为概率分布，大的放大、小的压缩
  { ariaLabel: 'Softmax turns dot products into probabilities. It amplifies big values, shrinks small ones.', text: 'Softmax turns dot products into probabilities. It amplifies big values, shrinks small ones.' },
  // 除以根号 d_k 防止高维点积过大导致梯度消失
  { ariaLabel: 'Dividing by sqrt(d_k) prevents large dot products in high dimensions.', text: 'Dividing by sqrt(d_k) prevents large dot products in high dimensions.' },
  // 多头注意力在不同子空间学习不同模式
  { ariaLabel: 'Multi-head attention learns different patterns in different subspaces.', text: 'Multi-head attention learns different patterns in different subspaces.' },
  // 自注意力 QKV 同源，交叉注意力 Q 来自 decoder、KV 来自 encoder
  { ariaLabel: 'Self-attention: QKV from same source. Cross-attention: Q from decoder, KV from encoder.', text: 'Self-attention: QKV from same source. Cross-attention: Q from decoder, KV from encoder.' },
  // 输入 → 线性层得 QKV → 点积 → 缩放 → softmax → 加权求和
  { ariaLabel: 'Input → linear layers → QKV → dot product → scale → softmax → weighted sum.', text: 'Input → linear layers → QKV → dot product → scale → softmax → weighted sum.' },
  // 因果 mask 是上三角矩阵，token 只能看到自己和前面
  { ariaLabel: 'Causal mask is upper triangular. Tokens only see themselves and prior tokens.', text: 'Causal mask is upper triangular. Tokens only see themselves and prior tokens.' },
  // 位置编码通过加向量注入位置信息，常用正弦函数或 RoPE
  { ariaLabel: 'Positional encoding adds position vectors. Sinusoidal functions or RoPE are common.', text: 'Positional encoding adds position vectors. Sinusoidal functions or RoPE are common.' },
  // 标准注意力 O(n²d)，时间和空间随序列长度平方增长
  { ariaLabel: 'Standard attention is O(n²d). Time and space grow quadratically with sequence length.', text: 'Standard attention is O(n²d). Time and space grow quadratically with sequence length.' },
  // Q 和 K 维度必须一致才能点积，V 可以不同
  { ariaLabel: 'Q and K must share dimensions for dot product. V can differ.', text: 'Q and K must share dimensions for dot product. V can differ.' },
  // 权重表示关注程度，Value 是每个位置的实际内容
  { ariaLabel: 'Weights show attention level. Values carry the actual content.', text: 'Weights show attention level. Values carry the actual content.' },
]

	</script>

<template>
  <main id="main">
    <header class="h">
    </header>
    <article class="ct">
      <ul class="pt">
        <li v-for="(book, index) in books" :key="index">
          <ASCIIGlitchLink
            href="#"
            :aria-label="book.ariaLabel"
            :dur="1000"
            :spread="1"
          >
            {{ book.text }}
          </ASCIIGlitchLink>
        </li>
      </ul>
    </article>
  </main>
</template>

<style scoped>
main {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.ct {
  margin: 0 0 0 3em;
  padding: 2em 1.6em;
  max-width: 52ch;
  position: relative;
  z-index: 1;
}

.ct > * {
  margin: 0.3rem 0 0;
}

.h a:focus,
.h a:hover {
  text-decoration: none;
}

header {
  margin-bottom: 0.5em;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0 0 0.5em 0;
}

li {
  margin: 1.6rem 0;
  position: relative;
}

.pt li {
  padding: 0 0 0 0.6em;
}

.pt li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 68%;
  width: 0.6em;
  height: 1px;
  background: var(--color-text);
  transform: scaleX(1);
  transform-origin: right;
  transition: transform 1s ease;
}

.pt li:hover::before {
  transform: scaleX(2);
  transition-duration: 0.3s;
}

.pt li a {
  display: inline-block;
  margin-left: 0.6em;
  white-space: nowrap;
}
</style>
