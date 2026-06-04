<template>
  <div id="campaign" class="max-w-full relative bg-black text-[#f8f4ee]">
    <div class="grid grid-cols-12">
      <div
        class="lg:col-span-7 col-span-12 relative gap-0 items-stretch min-h-150"
      >
        <img
          src="/src/assets/images/campaign.jpg"
          class="w-full h-full object-cover"
        />
      </div>
      <div
        class="lg:col-span-5 col-span-12 flex flex-col justify-center px-12 lg:px-20 py-24"
      >
        <p
          class="mb-5 text-[12px] uppercase text-[#f8f4ee]/60 tracking-[0.22em] sm:mb-8 sm:text-[12px]"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          Campaign · Autumn MMXXVI
        </p>
        <h3
          class="head mb-6 text-4xl font-semibold leading-tight sm:text-5xl lg:mb-10 te lg:text-[72px]"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          Silence,<br />
          wearing perfume.
        </h3>
        <p
          class="text-[#f8f4ee]/70 leading-relaxed max-w-md"
          data-aos="fade-left"
          data-aos-delay="400"
        >
          Photographed in the golden hour of late October. A study in restraint
          — the absence of noise, the presence of scent.
        </p>
        <a
          href="#"
          class="mt-12 text-[11px] tracking-[0.3em] uppercase pb-1 self-start group hover:scale-105"
          data-aos="zoom-in"
          data-aos-delay="500"
          >View Film
          <span
            class="absolute left-1/2 -bottom-2 h-px w-0 bg-[#f8f4ee]/40 transition-all duration-700 ease-out group-hover:w-full group-hover:left-0"
          ></span
        ></a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.head {
  font-family: "Cormorant Garamond", serif;
}
</style>
