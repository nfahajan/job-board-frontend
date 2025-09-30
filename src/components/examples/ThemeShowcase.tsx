"use client";

import { Star, MapPin, Building2, Users, Heart, Eye } from "lucide-react";

export function ThemeShowcase() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Workify Theme Showcase
          </h1>
          <p className="text-lg text-muted-foreground">
            Beautiful components designed with your refined pink/rose color
            scheme
          </p>
        </div>

        {/* Color Palette */}
        <div className="card p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Color Palette
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-lg mx-auto mb-2 shadow-sm"></div>
              <span className="text-sm text-muted-foreground">Primary</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-lg mx-auto mb-2 shadow-sm"></div>
              <span className="text-sm text-muted-foreground">Accent</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-lg mx-auto mb-2 shadow-sm"></div>
              <span className="text-sm text-muted-foreground">Secondary</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-lg mx-auto mb-2 shadow-sm"></div>
              <span className="text-sm text-muted-foreground">Muted</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="card p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Buttons
          </h2>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-secondary">Secondary Button</button>
            <button className="btn-primary disabled:opacity-50" disabled>
              Disabled Button
            </button>
            <button className="px-4 py-2 border border-border rounded-md hover:bg-accent transition-colors">
              Outline Button
            </button>
          </div>
        </div>

        {/* Form Elements */}
        <div className="card p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Form Elements
          </h2>
          <div className="space-y-4 max-w-md">
            <div>
              <label className="form-label">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="form-input w-full"
              />
            </div>
            <div>
              <label className="form-label">Search Jobs</label>
              <input
                type="text"
                placeholder="Job title or keywords"
                className="search-input w-full"
              />
            </div>
            <div>
              <label className="form-label">Message</label>
              <textarea
                placeholder="Your message here..."
                className="form-input w-full h-24"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-foreground">
            Cards & Components
          </h2>

          {/* Job Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="job-card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Senior React Developer
                  </h3>
                  <div className="flex items-center text-muted-foreground">
                    <Building2 size={16} className="mr-2" />
                    <span className="text-sm">TechCorp Inc.</span>
                  </div>
                </div>
                <div className="bg-primary/10 px-3 py-1 rounded-full">
                  <span className="text-xs font-medium text-primary">
                    Full-time
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Build amazing user experiences with React, TypeScript, and
                modern tools.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-muted-foreground">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">San Francisco, CA</span>
                </div>
                <button className="btn-primary text-sm px-4 py-2">Apply</button>
              </div>
            </div>

            <div className="company-card">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">TC</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    TechCorp Inc.
                  </h3>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-muted-foreground">4.8</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Leading technology company specializing in AI and cloud
                solutions.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-muted-foreground">
                  <Users size={16} className="mr-2" />
                  <span className="text-sm">1000+ employees</span>
                </div>
                <span className="text-sm text-primary">24 open jobs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Example */}
        <div className="card p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Navigation
          </h2>
          <nav className="flex space-x-6">
            <a href="#" className="nav-link nav-link-active">
              Home
            </a>
            <a href="#" className="nav-link">
              Jobs
            </a>
            <a href="#" className="nav-link">
              Companies
            </a>
            <a href="#" className="nav-link">
              About
            </a>
            <a href="#" className="nav-link">
              Contact
            </a>
          </nav>
        </div>

        {/* Background Gradients */}
        <div className="card p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Background Effects
          </h2>
          <div className="space-y-4">
            <div className="gradient-bg rounded-lg p-6 text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Gradient Background
              </h3>
              <p className="text-muted-foreground">
                Perfect for hero sections and highlights
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Card Background
              </h3>
              <p className="text-muted-foreground">
                Clean and minimal for content areas
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Elements */}
        <div className="card p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Interactive Elements
          </h2>
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:border-primary/30 transition-colors">
              <Heart size={16} />
              <span>Save Job</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:border-primary/30 transition-colors">
              <Eye size={16} />
              <span>View Details</span>
            </button>
            <div className="flex items-center space-x-2 px-4 py-2 bg-accent/20 border border-accent rounded-lg">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="text-accent-foreground">Featured</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
