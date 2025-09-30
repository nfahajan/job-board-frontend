import Link from "next/link";
import { ArrowRight, Sparkles, Users, Briefcase, Trophy } from "lucide-react";

export function CallToAction() {
  return (
    <section className="relative py-20 lg:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Header with Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
              <Sparkles className="w-12 h-12 text-yellow-300" />
            </div>
          </div>

          {/* Main Content */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Start Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
              {" "}
              Dream Career
            </span>
            ?
          </h2>

          <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto font-light">
            Join thousands of professionals who have found their dream jobs
            through Workify. Your next career opportunity is just a click away.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/auth/register"
              className="group relative inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 min-w-[200px]"
            >
              <span>Get Started Today</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </Link>

            <Link
              href="/jobs"
              className="group inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 min-w-[200px]"
            >
              <Briefcase className="mr-2 w-5 h-5" />
              <span>Browse Jobs</span>
            </Link>
          </div>

          {/* Bottom Text */}
          <p className="text-blue-200 text-sm mt-8 opacity-80">
            Free to join • No hidden fees • Start your journey today
          </p>
        </div>
      </div>
    </section>
  );
}
