"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Plus, X, Search, Check } from "lucide-react";

interface SkillsManagerProps {
  selectedSkills: string[];
  onSkillsChange: (skills: string[]) => void;
  maxSkills?: number;
}

interface Skill {
  id: string;
  name: string;
}

const POPULAR_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "Java",
  "C++",
  "C#",
  "PHP",
  "Ruby",
  "Go",
  "Rust",
  "Swift",
  "Kotlin",
  "Angular",
  "Vue.js",
  "Next.js",
  "Express.js",
  "Django",
  "Flask",
  "Spring Boot",
  "Laravel",
  "Symfony",
  "ASP.NET",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "AWS",
  "Docker",
  "Kubernetes",
  "Git",
  "CI/CD",
  "Agile",
  "Scrum",
  "Machine Learning",
  "Data Science",
  "DevOps",
  "HTML",
  "CSS",
  "SASS",
  "LESS",
  "Webpack",
  "Vite",
  "GraphQL",
  "REST API",
  "Jest",
  "Cypress",
  "Selenium",
  "Jira",
  "Confluence",
  "Slack",
  "Figma",
  "Sketch",
];

const CATEGORIES = {
  Frontend: [
    "JavaScript",
    "TypeScript",
    "React",
    "Vue.js",
    "Angular",
    "HTML",
    "CSS",
    "SASS",
    "LESS",
    "Next.js",
  ],
  Backend: [
    "Node.js",
    "Python",
    "Java",
    "C#",
    "PHP",
    "Ruby",
    "Go",
    "Rust",
    "Express.js",
    "Django",
    "Flask",
    "Spring Boot",
    "Laravel",
  ],
  Database: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  "Cloud & DevOps": ["AWS", "Docker", "Kubernetes", "CI/CD", "DevOps"],
  Tools: [
    "Git",
    "Jira",
    "Confluence",
    "Slack",
    "Figma",
    "Sketch",
    "Webpack",
    "Vite",
  ],
  Testing: ["Jest", "Cypress", "Selenium"],
  Methodologies: ["Agile", "Scrum", "Machine Learning", "Data Science"],
};

export default function SkillsManager({
  selectedSkills,
  onSkillsChange,
  maxSkills = 10,
}: SkillsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [customSkill, setCustomSkill] = useState("");

  // No backend skills API, using only popular skills
  const availableSkills: Skill[] = [];

  const addSkill = (skill: string) => {
    if (!selectedSkills.includes(skill) && selectedSkills.length < maxSkills) {
      onSkillsChange([...selectedSkills, skill]);
    }
  };

  const removeSkill = (skill: string) => {
    onSkillsChange(selectedSkills.filter((s) => s !== skill));
  };

  const addCustomSkill = () => {
    const trimmedSkill = customSkill.trim();
    if (
      trimmedSkill &&
      !selectedSkills.includes(trimmedSkill) &&
      selectedSkills.length < maxSkills
    ) {
      onSkillsChange([...selectedSkills, trimmedSkill]);
      setCustomSkill("");
    }
  };

  const getFilteredSkills = () => {
    const allSkills = Array.from(
      new Set([...POPULAR_SKILLS, ...availableSkills.map((s) => s.name)])
    );
    return allSkills.filter(
      (skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !selectedSkills.includes(skill)
    );
  };

  const getSkillsByCategory = () => {
    const filtered = getFilteredSkills();
    const categorized: { [key: string]: string[] } = {};

    Object.entries(CATEGORIES).forEach(([category, skills]) => {
      const categorySkills = skills.filter((skill) => filtered.includes(skill));
      if (categorySkills.length > 0) {
        categorized[category] = categorySkills;
      }
    });

    // Add uncategorized skills
    const categorizedSkills = Object.values(categorized).flat();
    const uncategorized = filtered.filter(
      (skill) => !categorizedSkills.includes(skill)
    );
    if (uncategorized.length > 0) {
      categorized["Other"] = uncategorized;
    }

    return categorized;
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>
          Required Skills ({selectedSkills.length}/{maxSkills})
        </Label>

        {/* Selected Skills */}
        {selectedSkills.length > 0 && (
          <div className="flex flex-wrap gap-2 p-3 border rounded-lg bg-gray-50">
            {selectedSkills.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1">
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="ml-2 hover:text-red-600 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Add Skill Controls */}
        <div className="flex gap-2">
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 md:h-12 justify-start"
              >
                <Search className="h-4 w-4 mr-2" />
                Add from popular skills
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="start">
              <Command>
                <CommandInput
                  placeholder="Search skills..."
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                />
                <CommandList>
                  <CommandEmpty>No skills found.</CommandEmpty>
                  {Object.entries(getSkillsByCategory()).map(
                    ([category, skills]) => (
                      <CommandGroup key={category} heading={category}>
                        {skills.slice(0, 10).map((skill) => (
                          <CommandItem
                            key={skill}
                            value={skill}
                            onSelect={() => {
                              addSkill(skill);
                              setIsOpen(false);
                            }}
                            disabled={selectedSkills.length >= maxSkills}
                          >
                            <Check
                              className={`mr-2 h-4 w-4 ${
                                selectedSkills.includes(skill)
                                  ? "opacity-100"
                                  : "opacity-0"
                              }`}
                            />
                            {skill}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        {/* Custom Skill Input */}
        <div className="flex gap-2">
          <Input
            placeholder="Add custom skill..."
            value={customSkill}
            className="md:h-12"
            onChange={(e) => setCustomSkill(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustomSkill();
              }
            }}
            disabled={selectedSkills.length >= maxSkills}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addCustomSkill}
            disabled={!customSkill.trim() || selectedSkills.length >= maxSkills}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Popular Skills Quick Add */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Quick Add Popular Skills</CardTitle>
          <CardDescription className="text-xs">
            Click to add commonly required skills
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex flex-wrap gap-2">
            {POPULAR_SKILLS.slice(0, 20).map((skill) => (
              <Button
                key={skill}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addSkill(skill)}
                disabled={
                  selectedSkills.includes(skill) ||
                  selectedSkills.length >= maxSkills
                }
                className="text-xs"
              >
                {skill}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Skill Limit Warning */}
      {selectedSkills.length >= maxSkills && (
        <div className="text-sm text-amber-600 bg-amber-50 p-2 rounded border">
          ⚠️ Maximum of {maxSkills} skills reached. Remove some skills to add
          more.
        </div>
      )}
    </div>
  );
}
