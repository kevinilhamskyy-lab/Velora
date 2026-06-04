<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 bg-[#1d1d1f]/30 backdrop-blur-xl border-b border-black/10"
    data-aos="fade-down"
    data-aos-delay="200"
  >
    <div
      class="max-w-350 mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between"
    >
      <div
        class="brand font-light lg:text-[28px] text-xl sm:text-2xl tracking-[0.24em] sm:tracking-[0.3em] text-[#f8f4ee]/90"
      >
        VELORA
      </div>
      <div class="lg:flex hidden items-center gap-8">
        <a
          href="#scent"
          class="text-[16px] text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
          >Scent</a
        >
        <a
          href="#notes"
          class="text-[16px] text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
          >Notes</a
        >
        <a
          href="#campaign"
          class="text-[16px] text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
          >Campaign</a
        >
        <a
          href="#collect"
          class="text-[16px] text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
          >Collections</a
        >
        <a
          href="#"
          class="text-[16px] text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
          >Contact</a
        >
      </div>
      <button class="lg:hidden text-[#f8f4ee]/70" @click="toggleMenu">
        <Menu v-if="!isOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
      <div class="flex items-center gap-2 sm:gap-3 lg:gap-6">
        <Search
          class="w-6 h-6 text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
        />
        <Heart
          class="w-6 h-6 text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
        />
        <ShoppingBag
          class="w-6 h-6 text-[#f8f4ee]/70 hover:text-[#f8f4ee] hover:scale-105 transition-all"
        />
      </div>
    </div>
    <Transition name="menu">
      <div
        v-if="isOpen"
        class="fixed top-20 left-0 w-full h-[45vh] backdrop-blur-lg bg-[#f8f4ee]/80 z-50 lg:hidden"
      >
        <div class="flex flex-col gap-7 p-8 text-2xl">
          <a
            href="#scent"
            @click="isOpen = false"
            class="text-[16px] text-[#1d1d1f]/80 hover:text-[#1d1d1f] hover:scale-105 transition-all"
            >Scent</a
          >
          <a
            href="#notes"
            @click="isOpen = false"
            class="text-[16px] text-[#1d1d1f]/80 hover:text-[#1d1d1f] hover:scale-105 transition-all"
            >Notes</a
          >
          <a
            href="#campaign"
            @click="isOpen = false"
            class="text-[16px] text-[#1d1d1f]/80 hover:text-[#1d1d1f] hover:scale-105 transition-all"
            >Campaign</a
          >
          <a
            href="#collect"
            @click="isOpen = false"
            class="text-[16px] text-[#1d1d1f]/80 hover:text-[#1d1d1f] hover:scale-105 transition-all"
            >Collections</a
          >
          <a
            href="#"
            @click="isOpen = false"
            class="text-[16px] text-[#1d1d1f]/80 hover:text-[#1d1d1f] hover:scale-105 transition-all"
            >Contact</a
          >
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { Search, ShoppingBag, Heart, Menu, X } from "lucide-vue-next";
import { ref } from "vue";

const isOpen = ref(false);

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};
</script>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: all 0.3s ease-in-out;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
