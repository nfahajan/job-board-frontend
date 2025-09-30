"use client";

import {
  Calculator,
  Megaphone,
  Palette,
  Code,
  Users,
  Car,
  Building,
  Stethoscope,
  GraduationCap,
  ShoppingCart,
  Camera,
  Utensils,
} from "lucide-react";

export function JobCategories() {
  const categories = [
    {
      icon: Calculator,
      title: "Accounting / Finance",
      count: "2,456 Jobs",
    },
    {
      icon: Megaphone,
      title: "Marketing",
      count: "1,234 Jobs",
    },
    {
      icon: Palette,
      title: "Design",
      count: "3,789 Jobs",
    },
    {
      icon: Code,
      title: "Development",
      count: "5,678 Jobs",
    },
    {
      icon: Users,
      title: "Human Resource",
      count: "1,890 Jobs",
    },
    {
      icon: Stethoscope,
      title: "Healthcare",
      count: "2,345 Jobs",
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={index}
                className="bg-[#f5f7fb] rounded-full p-2 text-center hover:shadow-lg transition-shadow flex gap-3 duration-200 items-center  cursor-pointer group"
              >
                <div className="size-12 min-h-12 min-w-12 flex bg-card rounded-full items-center justify-center group-hover:bg-blue-100 transition-colors">
                  <IconComponent className="w-8 h-8 text-blue-600" size={16} />
                </div>
                <h3 className="font-semibold text-gray-900  text-sm">
                  {category.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
