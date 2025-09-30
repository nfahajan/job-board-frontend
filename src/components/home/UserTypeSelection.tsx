"use client";

import Image from "next/image";
import Link from "next/link";
import employerImage from "../../../public/assets/employ.webp";
import candidateImage from "../../../public/assets/candidate.webp";

export function UserTypeSelection() {
  return (
    <section className="py-16 bg-card lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Employers Card */}
          <div className="relative bg-primary rounded-2xl overflow-hidden h-[300px] p-8 lg:p-12">
            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Employers
              </h2>
              <p className="text-white/90 text-sm mb-8 max-w-[300px]">
                Post job opportunities, find top talent, and build your dream
                team with our comprehensive hiring platform.
              </p>
              <Link
                href="/auth/register?role=employer"
                className="inline-block bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Register Account
              </Link>
            </div>

            {/* Image positioned at bottom right */}
            <div className="hidden lg:block absolute bottom-0 right-0 w-64 h-72">
              <Image
                src={employerImage}
                alt="Professional woman employer"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>

          {/* Candidates Card */}
          <div className="relative bg-red-400 rounded-2xl overflow-hidden h-[300px] p-8 lg:p-12">
            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Candidate
              </h2>
              <p className="text-white/90 text-sm mb-8 max-w-[300px]">
                Discover exciting career opportunities, showcase your skills,
                and connect with leading companies.
              </p>
              <Link
                href="/auth/register?role=jobseeker"
                className="inline-block bg-white text-red-500 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Register Account
              </Link>
            </div>

            {/* Image positioned at bottom right */}
            <div className="hidden lg:block absolute bottom-0 right-0 w-64 h-72">
              <Image
                src={candidateImage}
                alt="Happy candidate giving thumbs up"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
