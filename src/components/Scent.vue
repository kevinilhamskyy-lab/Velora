<template>
  <section
    id="scent"
    class="relative bg-[#a98c6c]/70 lg:py-28 py-16 px-10 lg:px-16"
  >
    <div class="max-w-6xl mx-auto">
      <p
        class="text-[14px] tracking-[0.3em] uppercase mb-6 text-center text-[#1d1d1f]/70"
        data-aos="fade-down"
        data-aos-delay="200"
      >
        Chapter i
      </p>
      <h1
        class="mt-2 tracking-tighter head lg:text-7xl text-4xl text-center font-semibold"
        data-aos="fade-down"
        data-aos-delay="200"
      >
        The Scent
      </h1>

      <div
        class="mt-5 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-end"
      >
        <article
          class="lg:translate-y-10"
          data-aos="fade-down"
          data-aos-delay="400"
        >
          <img
            src="/src/assets/images/note-jasmine.jpg"
            class="aspect-[4/5] w-full object-cover rounded-3xl hover:scale-105 transition-all"
          />
          <p class="mt-4 text-xs uppercase tracking-[0.3em]">Top</p>
          <h2 class="text-2xl head font-semibold">Bergamot</h2>
        </article>

        <article
          class="lg:-translate-y-8"
          data-aos="fade-down"
          data-aos-delay="200"
        >
          <img
            src="/src/assets/images/note-cedar.jpg"
            class="aspect-[3/4] w-full object-cover rounded-3xl hover:scale-105 transition-all"
          />
          <p class="mt-4 text-xs uppercase tracking-[0.3em]">Heart</p>
          <h2 class="text-2xl head font-semibold">Cedarwood</h2>
        </article>

        <article
          class="lg:translate-y-16"
          data-aos="fade-down"
          data-aos-delay="600"
        >
          <img
            src="/src/assets/images/note-amber.jpg"
            class="aspect-[4/5] w-full object-cover rounded-3xl hover:scale-105 transition-all"
          />
          <p class="mt-4 text-xs uppercase tracking-[0.3em]">Base</p>
          <h2 class="text-2xl head font-semibold">Amber Resin</h2>
        </article>
      </div>

      <p
        class="max-w-xl mx-auto italic text-2xl mt-8 lg:mt-30 text-center text-[#1d1d1f]/70 head"
      >
        "An olfactive memory — restrained, warm, undeniably present."
      </p>
    </div>
  </section>
</template>

<style scoped>
.head {
  font-family: "Cormorant Garamond", serif;
}
</style>
