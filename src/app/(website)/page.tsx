import { FeaturedJobs } from "@/components/home/FeaturedJobs";
import { FeaturedCompanies } from "@/components/home/FeaturedCompanies";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { CallToAction } from "@/components/home/CallToAction";
import { Stats } from "@/components/home/Stats";
import { Hero } from "@/components/home/Hero";
import { UserTypeSelection } from "@/components/home/UserTypeSelection";
import { JobCategories } from "@/components/home/JobCategories";

export default function Home() {
  return (
    <>
      <Hero />
      <JobCategories />
      <UserTypeSelection />
      <FeaturedJobs />
      <FeaturedCompanies />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <CallToAction />
    </>
  );
}
