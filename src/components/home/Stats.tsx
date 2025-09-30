import { Users, Briefcase, Building, TrendingUp } from "lucide-react";

export function Stats() {
  const stats = [
    {
      icon: Briefcase,
      number: "10,000+",
      label: "Active Jobs",
      description: "New opportunities added daily",
    },
    {
      icon: Building,
      number: "5,000+",
      label: "Companies",
      description: "Trusted employers worldwide",
    },
    {
      icon: Users,
      number: "100,000+",
      label: "Job Seekers",
      description: "Professionals finding careers",
    },
    {
      icon: TrendingUp,
      number: "95%",
      label: "Success Rate",
      description: "Successful job placements",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Professionals Worldwide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of professionals who have found their dream jobs
            through Workify
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <stat.icon className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-gray-700 mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-gray-500">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
