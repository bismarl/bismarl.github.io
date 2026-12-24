<script setup>
const articles = [
  {
    year: 2026,
    items: [
      {
        title: "Minimum marker densities for accurate genomic predictions and heritability estimates in three major North American and European spruce species",
        authors: "A Soro, P Lenz, J Beaulieu, JP Laverdière, S Nadeau, F Gagnon, F Ogut, H Wu, M Perron, J Bousquet.",
        source: "Heredity, 2026, 1-16.",
        doi: "10.1038/s41437-026-00836-7",
      },
      {
        title: "Vulnerability of soil organic carbon in Amazonian Podsols to changes in environmental conditions",
        authors: "N Nunan, C Chenu, V Pouteau, A Soro, K Potard, CR Montes, P Merdy, AJ Melfi, Y Lucas.",
        source: "Biogeosciences, 2026, 23(3) : 1279-1289.",
        doi: "10.5194/bg-23-1279-2026",
      },
    ],
  },
  {
    year: 2025,
    items: [
      {
        title: "A comprehensive framework to evaluate the financial impacts of genetic improvement on wood products from planted forests",
        authors: "C Chagnon, G Moreau, A Soro, C Bombardier-Cauffopé, et al.",
        source: "Canadian Journal of Forest Research, 2025, 55 : 1-15.",
        doi: "10.1139/cjfr-2024-0057",
      },
      {
        title: "Development and validation of an exome-wide SNP genotyping array for genomic prediction, GWAS and assessment of introgressive hybridization between black and red spruces",
        authors: "S Gérardi, F Gagnon, N Pavy, J Laroche, S Nadeau, B Boyle, A Soro, S Millican, I Thompson, A Thomson, M Perron, S Bockstette, J Beaulieu, P Lenz, J Bousquet.",
        source: "Préprint, bioRxiv, 2025, 2025.11.14.688480.",
        doi: "10.1101/2025.11.14.688480",
      },
    ],
  },
  {
    year: 2023,
    items: [
      {
        title: "The phenotypic and genetic effects of drought-induced stress on specific conductivity and wood anatomical properties in white spruce seedlings, and relationships with growth and wood density",
        authors: "A Soro, P Lenz, JR Roussel, S Nadeau, D Pothier, J Bousquet, A Achim.",
        source: "Frontiers in Plant Science, 2023, 14 : 1297314.",
        doi: "10.3389/fpls.2023.1297314",
      },
      {
        title: "The phenotypic and genetic effects of drought-induced stress on apical growth, ring width, wood density and biomass in white spruce seedlings",
        authors: "A Soro, P Lenz, JR Roussel, F Larochelle, J Bousquet, A Achim.",
        source: "New Forests, 2023, 54(5) : 789-811.",
        doi: "10.1007/s11056-022-09939-5",
      },
      {
        title: "Effect of organic amendment on the growth of Artemisia annua in the North of Côte d'Ivoire",
        authors: "S Konaré, KA Alui, S Silué, A Soro.",
        source: "Open Journal of Soil Science, 2023, 13(11) : 457-473.",
        doi: "10.4236/ojss.2023.1311021",
      },
    ],
  },
  {
    year: 2022,
    items: [
      {
        title: "Genetic influence on components of wood density variation in white spruce",
        authors: "A Soro, P Lenz, M Hassegawa, JR Roussel, J Bousquet, A Achim.",
        source: "Forestry, 2022, 95(2) : 153-165.",
        doi: "10.1093/forestry/cpab044",
      },
    ],
  },
];
</script>

<template>
  <div class="publications">
    <div
      class="h-[250px] flex flex-col md:flex-row items-center p-8 bg-publications bg-no-repeat bg-cover bg-center">
    </div>

    <div class="py-10 md:py-10 px-8">
      <section class="section">
        <h1 class="section-title">Articles de Journaux</h1>
        <div class="section-body">
          <template v-for="group in articles" :key="group.year">
            <div class="pill mt-6 first:mt-0">{{ group.year }}</div>
            <div v-for="article in group.items" :key="article.doi" class="mt-4">
              <p class="font-bold">
                <a :href="`https://doi.org/${article.doi}`" target="_blank" rel="noopener"
                  class="hover:text-green-800 hover:underline underline-offset-4">{{ article.title }}</a>
              </p>
              <p>{{ article.authors }}</p>
              <p><span class="italic">{{ article.source }}</span> · <a :href="`https://doi.org/${article.doi}`"
                  target="_blank" rel="noopener" class="text-green-800 underline underline-offset-4 break-words">DOI</a></p>
            </div>
          </template>
        </div>
      </section>

      <section class="section mt-12">
        <h1 class="section-title">Communications et colloques</h1>
        <div class="section-body">
          <div class="pill mt-6 first:mt-0">2026</div>
          <div class="mt-4">
            <p class="italic">Congrès de l'ACFAS, Trois-Rivières</p>
          </div>

          <div class="pill mt-6 first:mt-0">2025</div>
          <div class="mt-4">
            <p class="italic">Congrès de l'Association canadienne de la génétique forestière (Forest Genetics 2025), Ottawa</p>
          </div>

          <div class="pill mt-6 first:mt-0">2021</div>
          <div class="mt-4">
            <p class="font-bold">Sélection de plants qui maintiennent des propriétés du bois avantageuses en
              condition
              de sécheresse</p>
            <p class="italic">Réseau Reboisement Ligniculture Québec (2RLQ)</p>
          </div>

          <div class="pill mt-6 first:mt-0">2019</div>
          <div class="mt-4">
            <p class="font-bold">Variation des composantes de la densité du bois chez l'épinette blanche</p>
            <p class="italic">Congrès Modèle Québec</p>
          </div>
          <div class="mt-4">
            <p class="font-bold">La qualité du bois dans un climat changeant, une histoire de famille</p>
            <p class="italic">Ma thèse en 180 secondes, 3e place, Université Laval</p>
          </div>
          <div class="mt-4">
            <p class="font-bold">Genetic influence on wood density variation in white spruce</p>
            <p class="italic">Congrès de l'Association Canadienne de la génétique forestière</p>
          </div>

          <div class="pill mt-6 first:mt-0">2018</div>
          <div class="mt-4">
            <p class="font-bold">Variation des composantes de la densité du bois chez l'épinette blanche</p>
            <p class="italic">Congrès Modèle Québec</p>
          </div>
        </div>
      </section>
    </div>

  </div>
</template>
