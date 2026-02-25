import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold">Mounika Battu</h1>
          <p className="text-lg text-gray-600">Senior Data Scientist | Generative AI Engineer | 5+ Years Experience</p>
          <div className="flex justify-center gap-4 mt-4">
            <Button className="rounded-2xl">
              <Mail className="w-4 h-4 mr-2" /> Contact Me
            </Button>
            <Button variant="outline" className="rounded-2xl">
              <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
            </Button>
            <Button variant="outline" className="rounded-2xl">
              <Github className="w-4 h-4 mr-2" /> GitHub
            </Button>
          </div>
        </motion.section>

        {/* About Section */}
        <section>
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 space-y-4">
              <h2 className="text-2xl font-semibold">About Me</h2>
              <p>
                Results-driven Data Scientist with 5+ years of experience specializing in Generative AI,
                LLM-based applications, Prompt Engineering, and SQL automation. Experienced in building
                AI-powered systems using OpenAI, Azure Cognitive Search, Vector Databases, and FastAPI.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Projects Section */}
        <section className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-xl font-semibold">LLM-Based SQL Generator</h3>
              <p>
                Built an AI system that converts natural language queries into optimized SQL queries
                with strict business rule enforcement and validation logic.
              </p>
              <p className="text-sm text-gray-500">Tech: Python, OpenAI, Azure Cognitive Search</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-xl font-semibold">Multi-Turn Conversational AI</h3>
              <p>
                Implemented context retention and follow-up handling for revenue analytics use cases
                using LLM memory strategies.
              </p>
              <p className="text-sm text-gray-500">Tech: FastAPI, CrewAI, Vector DB</p>
            </CardContent>
          </Card>
        </section>

        {/* Skills Section */}
        <section>
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Technical Skills</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-700">
                <p>Python</p>
                <p>Generative AI</p>
                <p>Prompt Engineering</p>
                <p>Azure Cognitive Search</p>
                <p>SQL Optimization</p>
                <p>FastAPI</p>
                <p>Vector Databases</p>
                <p>Machine Learning</p>
                <p>Data Analytics</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Achievement Section */}
        <section>
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold">Achievements</h2>
              <p className="mt-3">
                🏆 Awarded <strong>Top Performer of the Month (March 2024)</strong>
                for outstanding contributions to Generative AI projects.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm pt-6">
          © {new Date().getFullYear()} Mounika Battu. All rights reserved.
        </footer>

      </div>
    </div>
  );
}
