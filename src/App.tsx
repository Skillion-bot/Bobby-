/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import { 
  Database, 
  Layers, 
  Search, 
  Mail, 
  Phone, 
  ArrowRight, 
  Code2, 
  Zap, 
  Target,
  BrainCircuit,
  Github,
  Linkedin,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";

const PROJECTS = [
  {
    id: "img-annot",
    title: "Image Annotation for Object Detection",
    icon: <Target className="w-6 h-6 text-sky-400" />,
    problem: "AI models require precise labeled images to detect objects accurately.",
    process: "Annotated thousands of images using bounding boxes and segmentation tools.",
    solution: "Delivered structured datasets optimized for training object detection models.",
    impact: "Improved model accuracy and reduced training errors.",
    tags: ["Computer Vision", "Bounding Boxes", "Segmentation"]
  },
  {
    id: "nlp-label",
    title: "Text Data Labeling for NLP",
    icon: <Layers className="w-6 h-6 text-indigo-400" />,
    problem: "NLP models struggle without clean, labeled text data.",
    process: "Classified and tagged large text datasets based on sentiment and intent.",
    solution: "Created high-quality labeled datasets for machine learning pipelines.",
    impact: "Increased model precision and reliability.",
    tags: ["NLP", "Sentiment Analysis", "Entity Tagging"]
  },
  {
    id: "qa-clean",
    title: "Data Cleaning & Quality Assurance",
    icon: <Search className="w-6 h-6 text-emerald-400" />,
    problem: "Raw datasets often contain inconsistencies and noise.",
    process: "Performed validation, filtering, and quality checks on datasets.",
    solution: "Delivered clean and structured datasets ready for AI training.",
    impact: "Reduced errors and improved data usability.",
    tags: ["Data QA", "ETL", "Validation"]
  }
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen font-sans">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-sky-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 w-full border-b border-slate-800/50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center font-bold text-slate-950">
                OP
              </div>
              <span className="font-mono font-bold tracking-tighter text-lg uppercase hidden sm:block">
                Ofoe Paul
              </span>
            </motion.div>
            
            <div className="flex gap-8 text-sm font-medium text-slate-400">
              {["Projects", "About", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-sky-400 transition-colors uppercase tracking-widest"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden px-4">
          <div className="max-w-7xl mx-auto text-center lg:text-left flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono uppercase tracking-[0.2em]"
              >
                <Zap className="w-3 h-3" />
                Available for New Datasets
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl lg:text-8xl font-bold font-sans leading-[0.9] tracking-tighter"
              >
                Data <span className="text-sky-400">Annotator</span> <br />
                & AI Data Specialist
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-400 max-w-xl lg:mx-0 mx-auto font-light leading-relaxed"
              >
                I specialize in preparing high-quality datasets that power machine learning models and AI systems. Precision, consistency, and efficiency in every label.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 justify-center lg:justify-start"
              >
                <a 
                  href="mailto:ofoeyawpaul1@gmail.com"
                  className="px-8 py-4 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-sky-500/20 flex items-center gap-2 active:scale-95"
                >
                  Get in touch
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="#projects"
                  className="px-8 py-4 bg-slate-900 border border-slate-800 hover:border-slate-700 font-bold rounded-xl transition-all flex items-center gap-2 active:scale-95"
                >
                  View Work
                </a>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="relative w-full max-w-md aspect-square lg:flex-1"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-[2.5rem] rotate-6 opacity-20 blur-2xl" />
              <div className="relative h-full w-full bg-slate-900 border border-slate-800 rounded-[2rem] p-8 flex flex-col justify-center gap-6 overflow-hidden">
                <BrainCircuit className="absolute -right-12 -top-12 w-48 h-48 text-sky-500/10" />
                
                <div className="space-y-2 relative z-10">
                  <div className="h-2 w-24 bg-sky-500/40 rounded-full" />
                  <div className="h-2 w-48 bg-slate-800 rounded-full" />
                  <div className="h-2 w-32 bg-slate-800 rounded-full" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="aspect-square rounded-2xl bg-slate-800/50 border border-slate-700/50 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
                
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center">
                    <Database className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-sky-400 uppercase tracking-wider">Status</div>
                    <div className="text-sm font-bold">Optimizing Pipeline...</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Selected Work Section */}
        <section id="projects" className="py-24 px-4 bg-slate-900/30">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-3xl lg:text-5xl font-bold">Selected Work</h2>
              <p className="text-slate-400 font-light">Showcasing data preparation excellence across multiple domains of machine learning.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-400/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative h-full p-8 rounded-3xl border border-slate-800 bg-slate-900/50 transition-all hover:border-sky-500/30">
                    <div className="mb-6 p-3 w-fit rounded-2xl bg-slate-950 border border-slate-800">
                      {project.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-4 group-hover:text-sky-400 transition-colors uppercase tracking-tight">
                      {project.title}
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mb-1">The Problem</span>
                        <p className="text-sm text-slate-400 leading-relaxed">{project.problem}</p>
                      </div>
                      
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-sky-500 block mb-1">Process</span>
                        <p className="text-sm text-slate-300 leading-relaxed">{project.process}</p>
                      </div>
                      
                      <div className="pt-4 border-t border-slate-800">
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-slate-800 text-[10px] text-slate-400 rounded-md uppercase font-mono">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 flex items-center justify-between">
                         <div className="flex flex-col">
                            <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 block">Impact</span>
                            <span className="text-xs font-medium text-emerald-400">{project.impact}</span>
                         </div>
                         <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-sky-400 transition-all group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
               >
                  <div className="p-12 rounded-[2.5rem] bg-indigo-600 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent)] opacity-100" />
                    <code className="relative z-10 text-indigo-200 font-mono text-sm block space-y-2">
                      <div className="flex gap-2"><span className="text-white">{"{"}</span></div>
                      <div className="pl-4 flex gap-2">"name": <span className="text-sky-300">"Ofoe Paul"</span>,</div>
                      <div className="pl-4 flex gap-2">"role": <span className="text-sky-300">"Data Annotator"</span>,</div>
                      <div className="pl-4 flex gap-2">"precision": <span className="text-sky-300">"High"</span>,</div>
                      <div className="pl-4 flex gap-2">"specialties": [</div>
                      <div className="pl-8 text-sky-300">"Computer Vision",</div>
                      <div className="pl-8 text-sky-300">"NLP",</div>
                      <div className="pl-8 text-sky-300">"Data QA"</div>
                      <div className="pl-4">],</div>
                      <div className="pl-4">"passion": <span className="text-sky-300">"AI Data Readiness"</span></div>
                      <div>{"}"}</div>
                    </code>
                  </div>
               </motion.div>

               <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
               >
                  <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">Precision at Scale</h2>
                  <div className="space-y-6 text-lg text-slate-400 font-light leading-relaxed">
                    <p>I am a detail-oriented Data Annotator passionate about supporting AI systems with accurate and reliable data. I focus on precision, consistency, and efficiency in every dataset I work on.</p>
                    <p>In the world of AI, the model is only as good as the data it consumes. My mission is to ensure that every label, every bounding box, and every tag contributes to a more accurate and ethical AI future.</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-800">
                    <div>
                      <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                      <div className="text-xs uppercase tracking-[0.2em] font-mono text-slate-500">Label Precision</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white mb-1">10k+</div>
                      <div className="text-xs uppercase tracking-[0.2em] font-mono text-slate-500">Items Annotated</div>
                    </div>
                  </div>
               </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-4">
          <div className="max-w-3xl mx-auto glass rounded-[2.5rem] p-8 lg:p-16 text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter uppercase">Let's Build <br /> Better <span className="text-sky-400 font-mono italic tracking-normal">Data</span></h2>
              <p className="text-slate-400 font-light max-w-md mx-auto">Ready to prepare your next dataset? Let's connect and discuss your project requirements.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <a 
                href="mailto:ofoeyawpaul1@gmail.com"
                className="group flex flex-col items-center gap-4 p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 transition-all"
              >
                <div className="p-4 rounded-2xl bg-sky-500/10 text-sky-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-mono tracking-widest text-slate-500">Email Me</div>
                  <div className="text-sm font-semibold truncate max-w-full">ofoeyawpaul1@gmail.com</div>
                </div>
              </a>

              <a 
                href="tel:0207044069"
                className="group flex flex-col items-center gap-4 p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 transition-all"
              >
                <div className="p-4 rounded-2xl bg-sky-500/10 text-sky-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-mono tracking-widest text-slate-500">Call Me</div>
                  <div className="text-sm font-semibold">0207044069</div>
                </div>
              </a>
            </div>

            <div className="flex justify-center gap-6 pt-8 border-t border-slate-800">
               {[
                 { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn" },
                 { icon: <Github className="w-5 h-5" />, label: "GitHub" },
                 { icon: <ExternalLink className="w-5 h-5" />, label: "Blog" }
               ].map((social, i) => (
                 <button key={i} className="text-slate-500 hover:text-white transition-colors">
                   {social.icon}
                 </button>
               ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-slate-800 rounded flex items-center justify-center text-[10px] font-bold text-slate-400">
              OP
            </div>
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">
              &copy; {new Date().getFullYear()} Ofoe Paul — Datasets for AI
            </span>
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors uppercase tracking-widest">Privacy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
