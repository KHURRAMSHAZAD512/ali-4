import { populationData } from "@/data/populationData"

export default function CountryList() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-lg mt-10">
      <h3 className="text-2xl font-bold text-blue-600 mb-4 text-center">Country List</h3>
      <ul className="divide-y divide-gray-300 dark:divide-gray-700">
        {populationData.map((country, index) => (
          <li
            key={index}
            className="flex justify-between py-3 text-gray-700 dark:text-gray-300"
          >
            <span className="font-medium">{country.country}</span>
            <span>{country.population.toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
