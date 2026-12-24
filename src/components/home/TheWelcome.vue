<script setup>
const degrees = [
  {
    years: "2017-2021",
    title: "Doctorat en sciences forestières",
    school: "Université Laval, Québec, Canada",
  },
  {
    years: "2015-2016",
    title: "Master en gestion des sols et services écosystémiques",
    school: "AgroParisTech – Université Paris-Saclay, France",
  },
  {
    years: "2013-2015",
    title: "Master en écologie, biodiversité et évolution",
    school: "Sorbonne Université, Paris, France",
  },
  {
    years: "2010-2013",
    title: "Licence en biologie et écologie générale",
    school: "Université d'El-Tarf, Algérie",
  },
];
</script>

<template>
  <div>
    <div class="relative bg-header bg-no-repeat bg-cover bg-center">
      <div class="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20"></div>
      <div class="relative flex flex-col md:flex-row items-center gap-8 md:gap-12 px-8 pt-20 pb-12 md:py-14">
        <img src="@/assets/images/andre.jpg"
          class="h-40 w-40 md:h-48 md:w-48 shrink-0 rounded-full ring-4 ring-white/80" alt="André Soro" />
        <div class="text-center md:text-left text-white">
          <h1 class="text-3xl md:text-5xl font-bold">André Soro, PhD</h1>
          <p class="mt-3 text-lg md:text-2xl">Chercheur en génomique forestière à l'Université Laval</p>
          <div class="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
            <a href="mailto:dogninema-andre.soro.1@ulaval.ca" class="button font-display bg-green-700 border-green-700 hover:bg-green-800">Me contacter</a>
            <a href="https://www.linkedin.com/in/andresoro" target="_blank" rel="noopener"
              class="button font-display border-white hover:bg-white/20">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>

    <div class="py-10 px-8">
      <section class="section">
        <h2 class="section-title">À propos</h2>
        <div class="section-body space-y-4">
          <p>
            <span class="font-bold">André Soro, PhD</span> est chercheur postdoctoral au 
            <span class="font-semibold">Département des sciences du bois et de la forêt</span> 
            et à l'<span class="font-semibold">Institut de biologie intégrative et des systèmes (IBIS)</span> 
            de l'Université Laval (Québec, Canada). Sous la supervision de Jean Bousquet, PhD, et de Patrick Lenz, PhD, il mène des recherches sur une variété de sujets en sciences forestières, à l'interface de la génétique et de la génomique forestières, de la physiologie des arbres, de la science du bois et de la sylviculture. Ses travaux portent notamment sur la sélection génomique pour l'amélioration de la croissance et des caractères adaptatifs chez les épinettes (noire, blanche, et de Norvège), à laquelle il contribue entre autres dans le cadre de projets d'envergure comme <span class="font-bold">FastTRAC II</span> et <span class="font-bold">Spruce-Up</span>.
          </p>

          <p>
            André possède plusieurs années d'expérience en recherche et en enseignement. Il a travaillé sur de nombreux sujets au sein de la Faculté de foresterie, de géographie et de géomatique de l'Université Laval, où il a également enseigné, notamment le cours d'Anatomie et structure du bois. Membre du Centre d'étude de la forêt (CEF), il est associé au Service canadien des forêts et a été membre du Centre de recherche sur les matériaux renouvelables de l'Université Laval. Il est par ailleurs éditeur associé de la revue Écoscience et évaluateur pour plusieurs revues scientifiques internationales. Durant son séjour en France, il a enseigné les sciences de la vie et de la Terre au secondaire.
          </p>

          <p>
            Originaire de la Côte d'Ivoire, André a réalisé son doctorat à l'Université Laval sous la supervision d'Alexis Achim, de Patrick Lenz et de Jean Bousquet, après des études en France et en Algérie.
          </p>
        </div>
      </section>

      <section class="section mt-12">
        <h2 class="section-title">Formation</h2>
        <ul class="section-body space-y-4">
          <li v-for="degree in degrees" :key="degree.title" class="sm:flex sm:gap-6">
            <p class="shrink-0 sm:w-24 text-stone-600">{{ degree.years }}</p>
            <div>
              <p class="font-semibold">{{ degree.title }}</p>
              <p>{{ degree.school }}</p>
            </div>
          </li>
        </ul>
      </section>

      <section class="section mt-12">
        <h2 class="section-title">Intérêts de recherche</h2>
        <div class="section-body">
          <p class="leading-loose">
            Sa passion pour la recherche prend racine dans son désir de comprendre et de préserver les écosystèmes forestiers. Au fil de ses études et de ses travaux, il a été captivé par la complexité des interactions entre les arbres, leur environnement et les facteurs génétiques qui façonnent leur croissance et leur adaptation. Ses principaux domaines d'intérêt sont la <span class="pill">génétique forestière</span>, la <span class="pill">génomique forestière</span>, la <span class="pill">physiologie des arbres</span>, la <span class="pill">science du bois</span> et la <span class="pill">sylviculture</span>, au service d'une meilleure compréhension de l'adaptation des forêts aux changements climatiques.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.button {
  @apply inline-block rounded-md border px-5 py-2 font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white;
}
</style>
