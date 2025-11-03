import PopulationChart from "@/components/PopulationChart"

export default function Home() {
  return (
    <section className="py-20 px-6">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-12">🌍 World Population Dashboard</h1>
      <PopulationChart />

      <div className="max-w-4xl mx-auto mt-10 text-center text-gray-700 dark:text-gray-300">
        <p>
          This dashboard displays the estimated population of the top 10 most populated countries in 2025.
          It helps visualize how population is distributed around the world.
        </p>
      </div>
    </section>
  )
}
