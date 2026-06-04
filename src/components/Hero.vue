<template>
  <section class="relative min-h-screen overflow-hidden bg-[#f8f4ee] hero">
    <div
      class="grid grid-cols-12 gap-8 px-10 lg:px-16 pt-40 pb-24 relative z-10 items-center min-h-screen text-[#f8f4ee]"
    >
      <div class="col-span-12 lg:col-span-7 flex flex-col">
        <p
          class="uppercase text-[10px] tracking-[0.4em] mb-8 text-[#f8f4ee]/80"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          New Fragrance chapter· MMXXVI
        </p>
        <h1
          class="lg:text-8xl text-5xl font-semibold font-gr mb-8 max-w-3xl tracking-[0.005em] lg:leading-24 text-[#f8f4ee]/80"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          The <span class="text-[#a98c6c] italic">softness</span> of amber,
          <br />The <span class="text-[#a98c6c] italic">depth</span> of night.
        </h1>
        <p
          class="text-[#f8f4ee]/60 text-sm lg:text-base leading-relaxed md:max-w-112.5 max-w-[320px] mb-4"
          data-aos="fade-down"
          data-aos-delay="400"
        >
          A study in restraint — warm resin, dried magnolia, a thread of cedar
          smoke. Composed in Grasse, bottled by hand.
        </p>
        <div
          class="mt-6 flex md:flex-row flex-col items-start gap-2 md:gap-8 md:items-center"
        >
          <a
            href="#scent"
            class="flex lg:px-8 px-4 py-4 text-[11px] tracking-[0.35em] uppercase border border-[#f8f4ee]/40 hover:border-[#f8f4ee]/80 group"
            data-aos="zoom-in"
            data-aos-delay="500"
          >
            Shop Velora Noir
            <ArrowRight class="w-4 h-4 ms-1 arrow group-hover:translate-x-2" />
          </a>
          <div
            class="px-4 lg:px-8 py-4"
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            <a
              href="#notes"
              class="relative tracking-[0.35em] text-[11px] uppercase group hover:scale-105"
            >
              The Story
              <span
                class="absolute left-1/2 -bottom-2 h-px w-0 bg-[#f8f4ee]/40 transition-all duration-700 ease-out group-hover:w-full group-hover:left-0"
              ></span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.hero {
  background-image:
    linear-gradient(
      90deg,
      rgba(42, 24, 16, 0.75) 0%,
      rgba(42, 24, 16, 0.45) 45%,
      rgba(42, 24, 16, 0.15) 100%
    ),
    url(/src/assets/images/hero-bg.jpg);
  background-size: cover;
  background-position: center;
}
.font-gr {
  font-family: "Cormorant Garamond", serif;
}
.arrow {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
</style>

<script setup>
import { ArrowRight } from "lucide-vue-next";
</script>
