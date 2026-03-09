import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function GenerativeAIDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-6 md:p-12">
      <motion.h1
        className="text-4xl md:text-6xl font-bold text-center text-indigo-800 mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Generative AI Playground
      </motion.h1>

      <motion.p
        className="text-center text-gray-600 text-lg mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Type your prompt and explore the power of AI generation with a simple and clean interface.
      </motion.p>

      <div className="max-w-3xl mx-auto">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4">
              <Textarea
                rows={6}
                placeholder="Enter your creative prompt here..."
                className="resize-none text-lg p-4 rounded-xl shadow-sm border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <div className="flex justify-end">
                <Button className="flex gap-2 items-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl">
                  <Sparkles className="w-5 h-5" /> Generate
                </Button>
              </div>
              <div className="mt-6 text-gray-800 text-base font-medium">
                AI-generated output will appear here...
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
