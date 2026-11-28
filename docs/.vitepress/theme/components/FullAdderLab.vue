<script setup lang="ts">
// 第 22 关全加器的手绘交互电路：拨动 A、B、Cin，看电流怎么走
import { computed, reactive, ref } from 'vue'

const s = reactive({ A: 1, B: 0, Cin: 1 })
const view = ref<'all' | 'sum' | 'carry'>('all')

const v = computed(() => {
  const P = s.A ^ s.B, G = s.A & s.B, H = P & s.Cin
  return { ...s, P, G, H, Sum: P ^ s.Cin, Cout: G | H } as Record<string, number>
})
const on = (net: string) => ({ on: v.value[net] === 1 })
const dim = (use: string) => ({ dim: view.value !== 'all' && use !== 'both' && use !== view.value })

const explain = computed(() => {
  const { P, G, H, Sum, Cout, Cin } = v.value
  const carry = G ? 'A 和 B 都是 1，左下的 AND 产生进位 G。'
    : H ? 'P 和 Cin 都是 1，右边的 AND 产生进位 H。'
    : '两个 AND 都输出 0，这次没有进位。'
  const sum = `第一个 XOR 先算出 P = ${P}，再和 Cin = ${Cin} 异或，得到 Sum = ${Sum}。`
  if (view.value === 'sum') return sum
  if (view.value === 'carry') return `${carry}最后的 OR 输出 Cout = ${Cout}。`
  return sum + carry
})

const truth = Array.from({ length: 8 }, (_, n) => {
  const bits = [n >> 2, (n >> 1) & 1, n & 1]
  const total = bits[0] + bits[1] + bits[2]
  return [...bits, total & 1, total >> 1]
})
const current = computed(() => s.A * 4 + s.B * 2 + s.Cin)
const tabs = [['all', '全部接线'], ['sum', '只看 Sum'], ['carry', '只看 Cout']] as const
</script>

<template>
  <section class="lab" aria-label="全加器交互电路">
    <div class="lab-bar">
      <strong>动手试试：拨动下面的输入</strong>
      <div class="lab-tabs">
        <button v-for="[key, text] in tabs" :key="key" type="button" :aria-pressed="view === key" @click="view = key">{{ text }}</button>
      </div>
    </div>
    <div class="lab-canvas" tabindex="0" aria-label="电路图，可左右滑动">
      <svg viewBox="0 0 850 250" role="img" aria-label="五个门组成的一位全加器">
        <g :class="on('A')"><path class="wire" d="M72 49H125V65H193" /><path class="wire" :class="dim('carry')" d="M125 49V188H193" /><circle class="junction" cx="125" cy="49" r="4" /><text class="terminal" x="15" y="54">A {{ v.A }}</text></g>
        <g :class="on('B')"><path class="wire" d="M72 102H153V89H193" /><path class="wire" :class="dim('carry')" d="M153 102V212H193" /><circle class="junction" cx="153" cy="102" r="4" /><text class="terminal" x="15" y="107">B {{ v.B }}</text></g>
        <g><rect class="gate" x="193" y="53" width="76" height="48" rx="9" /><text class="gate-name" x="231" y="83">XOR</text></g>
        <g :class="dim('carry')"><rect class="gate" x="193" y="176" width="76" height="48" rx="9" /><text class="gate-name" x="231" y="206">AND</text></g>
        <g :class="on('P')"><path class="wire" d="M269 77H335" /><path class="wire" :class="dim('sum')" d="M335 77V60H467" /><path class="wire" :class="dim('carry')" d="M335 77V141H467" /><circle class="junction" cx="335" cy="77" r="4" /><text class="wirelabel" x="275" y="68">P={{ v.P }}</text></g>
        <path class="bridge" d="M422 135Q434 141 422 147" />
        <g :class="on('Cin')"><text class="terminal" x="346" y="115">Cin {{ v.Cin }}</text><path class="wire" d="M407 110H422" /><path class="wire" :class="dim('sum')" d="M422 110V84H467" /><path class="wire" :class="dim('carry')" d="M422 110V135Q434 141 422 147V165H467" /><circle class="junction" cx="422" cy="110" r="4" /></g>
        <g :class="dim('sum')"><rect class="gate" x="467" y="48" width="76" height="48" rx="9" /><text class="gate-name" x="505" y="78">XOR</text></g>
        <g :class="dim('carry')"><rect class="gate" x="467" y="129" width="76" height="48" rx="9" /><text class="gate-name" x="505" y="159">AND</text></g>
        <g :class="[on('Sum'), dim('sum')]"><path class="wire" d="M543 72H744" /><text class="terminal" x="752" y="77">Sum {{ v.Sum }}</text></g>
        <g :class="[on('G'), dim('carry')]"><path class="wire" d="M269 200H627" /><text class="wirelabel" x="340" y="192">G={{ v.G }}</text></g>
        <g :class="[on('H'), dim('carry')]"><path class="wire" d="M543 153H580V176H627" /><text class="wirelabel" x="551" y="143">H={{ v.H }}</text></g>
        <g :class="dim('carry')"><rect class="gate" x="627" y="164" width="76" height="48" rx="9" /><text class="gate-name" x="665" y="194">OR</text></g>
        <g :class="[on('Cout'), dim('carry')]"><path class="wire" d="M703 188H744" /><text class="terminal" x="752" y="193">Cout {{ v.Cout }}</text></g>
      </svg>
    </div>
    <div class="lab-legend">
      <span><i class="on" />绿色 = 1（通电）</span><span><i />灰色 = 0（断电）</span><span>● 分线点；没有圆点的交叉互不相连</span>
    </div>
    <div class="lab-control">
      <div class="lab-inputs">
        <button v-for="name in (['A', 'B', 'Cin'] as const)" :key="name" type="button" class="bit" :aria-pressed="s[name] === 1" @click="s[name] ^= 1">{{ name }} = {{ s[name] }}</button>
      </div>
      <output class="lab-result">{{ s.A }} + {{ s.B }} + {{ s.Cin }} = {{ s.A + s.B + s.Cin }}，二进制写作 {{ v.Cout }}{{ v.Sum }}</output>
    </div>
    <p class="lab-explain" aria-live="polite">{{ explain }}</p>
    <details class="lab-truth">
      <summary>对照全部 8 种输入</summary>
      <table>
        <thead><tr><th>A</th><th>B</th><th>Cin</th><th>Sum</th><th>Cout</th></tr></thead>
        <tbody><tr v-for="(row, i) in truth" :key="i" :class="{ current: i === current }"><td v-for="(b, j) in row" :key="j">{{ b }}</td></tr></tbody>
      </table>
    </details>
  </section>
</template>
