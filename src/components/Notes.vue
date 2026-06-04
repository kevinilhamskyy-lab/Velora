<template>
  <section
    id="notes"
    class="relative overflow-hidden bg-[#a98c6c]/20 py-20 sm:py-24 lg:py-40"
  >
    <div class="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
      <p
        class="mb-5 text-center text-[12px] uppercase tracking-[0.28em] text-[#1d1d1f]/70 sm:text-[14px] sm:tracking-[0.3em]"
        data-aos="fade-down"
        data-aos-delay="200"
      >
        Chapter II
      </p>
      <h1
        class="head text-center text-4xl font-semibold tracking-tight sm:text-5xl lg:text-7xl"
        data-aos="fade-down"
        data-aos-delay="300"
      >
        The Notes
      </h1>
      <p
        class="head mx-auto mt-4 max-w-[20rem] text-center text-lg italic leading-relaxed text-[#1d1d1f]/70 sm:max-w-xl sm:text-xl lg:text-2xl"
        data-aos="fade-down"
        data-aos-delay="400"
      >
        Each note was selected not merely for scent, but for the memory it
        leaves behind
      </p>
    </div>
    <div class="relative mt-10 w-full overflow-hidden whitespace-nowrap sm:mt-12">
      <div
        class="pointer-events-none absolute left-0 top-0 z-10 h-full w-10 bg-gradient-to-r from-[#ded1bd] to-transparent sm:w-20 lg:w-24"
      ></div>
      <div
        class="ticker flex gap-8 text-sm uppercase tracking-[0.24em] text-[#1d1d1f]/70 sm:gap-12 sm:text-base lg:gap-16 lg:text-lg"
        data-aos="fade-down"
        data-aos-delay="300"
      >
        <div v-for="(item, index) in duplicatedItems" :key="index">
          {{ item.icon }} {{ item.name }}
        </div>
      </div>
      <div
        class="pointer-events-none absolute right-0 top-0 z-10 h-full w-10 bg-gradient-to-l from-[#ded1bd] to-transparent sm:w-20 lg:w-24"
      ></div>
    </div>

    <div
      class="mx-auto mt-20 max-w-6xl space-y-20 px-6 sm:mt-24 sm:space-y-24 sm:px-8 lg:mt-32 lg:space-y-32 lg:px-16"
    >
      <div class="grid grid-cols-12 items-center gap-6 lg:gap-16">
        <div
          class="col-span-12 lg:col-span-6"
          data-aos="fade-right"
          data-aos-delay="300"
        >
          <img
            src="/src/assets/images/notes-top.jpg"
            class="mx-auto aspect-[4/5] w-full max-w-[28rem] rounded-xl object-cover shadow-2xl shadow-[#1d1d1f]/10 lg:mx-0 lg:max-w-none lg:rounded-2xl"
            alt="Bright perfume ingredients for Velora top notes"
          />
        </div>
        <div class="col-span-12 lg:col-span-6">
          <p
            class="mb-5 text-[11px] uppercase tracking-[0.22em] text-[#1d1d1f]/70 sm:mb-8 sm:text-[12px]"
            data-aos="fade-left"
            data-aos-delay="300"
          >
            01 - Olfactive
          </p>
          <h3
            class="head mb-6 text-4xl font-semibold leading-none sm:text-5xl lg:mb-10 lg:text-[64px]"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            Top Notes
          </h3>
          <p
            class="mb-6 text-xs uppercase leading-relaxed tracking-[0.18em] text-[#1d1d1f]/70 sm:text-sm sm:tracking-[0.3em] lg:mb-8"
            data-aos="fade-left"
            data-aos-delay="500"
          >
            Bergamot / Neroli / Jasmine
          </p>
          <p
            class="head max-w-md text-lg font-semibold italic leading-relaxed text-[#1d1d1f]/70 sm:text-xl lg:text-[22px]"
            data-aos="fade-left"
            data-aos-delay="600"
          >
            Like the first golden light spilling across a quiet room - bright,
            clean, weightless. The breath you take before the day begins.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-12 items-center gap-6 lg:gap-16">
        <div class="order-2 col-span-12 lg:order-1 lg:col-span-6">
          <p
            class="mb-5 text-[11px] uppercase tracking-[0.22em] text-[#1d1d1f]/70 sm:mb-8 sm:text-[12px]"
            data-aos="fade-right"
            data-aos-delay="300"
          >
            02 - Olfactive
          </p>
          <h3
            class="head mb-6 text-4xl font-semibold leading-none sm:text-5xl lg:mb-10 lg:text-[64px]"
            data-aos="fade-right"
            data-aos-delay="400"
          >
            Middle Notes
          </h3>
          <p
            class="mb-6 text-xs uppercase leading-relaxed tracking-[0.18em] text-[#1d1d1f]/70 sm:text-sm sm:tracking-[0.3em] lg:mb-8"
            data-aos="fade-right"
            data-aos-delay="500"
          >
            Cedar / Magnolia / Vetiver
          </p>
          <p
            class="head max-w-md text-lg font-semibold italic leading-relaxed text-[#1d1d1f]/70 sm:text-xl lg:text-[22px]"
            data-aos="fade-right"
            data-aos-delay="600"
          >
            Soft as linen catching a breeze. A slow afternoon, an open window,
            the hush of fabric moving against warm skin.
          </p>
        </div>
        <div
          class="order-1 col-span-12 lg:order-2 lg:col-span-6"
          data-aos="fade-left"
          data-aos-delay="700"
        >
          <img
            src="/src/assets/images/notes-middle.jpg"
            class="mx-auto aspect-[4/5] w-full max-w-[28rem] rounded-xl object-cover shadow-2xl shadow-[#1d1d1f]/10 lg:mx-0 lg:max-w-none lg:rounded-2xl"
            alt="Soft perfume ingredients for Velora middle notes"
          />
        </div>
      </div>

      <div class="grid grid-cols-12 items-center gap-6 lg:gap-16">
        <div
          class="col-span-12 lg:col-span-6"
          data-aos="fade-right"
          data-aos-delay="300"
        >
          <img
            src="/src/assets/images/notes-base.jpg"
            class="mx-auto aspect-[4/5] w-full max-w-[28rem] rounded-xl object-cover shadow-2xl shadow-[#1d1d1f]/10 lg:mx-0 lg:max-w-none lg:rounded-2xl"
            alt="Warm perfume ingredients for Velora base notes"
          />
        </div>
        <div class="col-span-12 lg:col-span-6">
          <p
            class="mb-5 text-[11px] uppercase tracking-[0.22em] text-[#1d1d1f]/70 sm:mb-8 sm:text-[12px]"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            03 - Olfactive
          </p>
          <h3
            class="head mb-6 text-4xl font-semibold leading-none sm:text-5xl lg:mb-10 lg:text-[64px]"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            Base Notes
          </h3>
          <p
            class="mb-6 text-xs uppercase leading-relaxed tracking-[0.18em] text-[#1d1d1f]/70 sm:text-sm sm:tracking-[0.3em] lg:mb-8"
            data-aos="fade-left"
            data-aos-delay="500"
          >
            Amber / Labdanum / Musk
          </p>
          <p
            class="head max-w-md text-lg font-semibold italic leading-relaxed text-[#1d1d1f]/70 sm:text-xl lg:text-[22px]"
            data-aos="fade-left"
            data-aos-delay="600"
          >
            Dark wood, a single candle, the curl of smoke after it is blown out.
            Warmth that stays on the skin long after the night fades.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.head {
  font-family: "Cormorant Garamond", serif;
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.ticker {
  width: max-content;
  animation: marquee 25s linear infinite;
}
</style>

<script setup>
const items = [
  { name: "Bergamot", icon: "✺" },
  { name: "Neroli", icon: "❖" },
  { name: "Cedar", icon: "✦" },
  { name: "Vetiver", icon: "❋" },
  { name: "Jasmine", icon: "✿" },
  { name: "Magnolia", icon: "❀" },
  { name: "Amber", icon: "◈" },
  { name: "Labdanum", icon: "❉" },
  { name: "Musk", icon: "✧" },
];

const duplicatedItems = [...items, ...items];
</script>
