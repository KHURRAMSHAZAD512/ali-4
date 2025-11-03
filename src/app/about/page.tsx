export default function About() {
  return (
    <section className="py-20 px-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-6">About This Project 🌍</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          The <strong>World Population Dashboard</strong> is a simple and educational web app
          built using <strong>Next.js, React, and Chart.js</strong>.  
          Its goal is to help users understand how population changes across different countries.
        </p>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold text-blue-500 mb-2">📊 Data Visualization</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Using bar charts, users can easily compare the population of various countries.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold text-blue-500 mb-2">💡 Educational Use</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Students and teachers can use this dashboard to analyze global population trends.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
