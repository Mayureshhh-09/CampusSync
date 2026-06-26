/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, ChevronRight, Github, ArrowRight, Bell, Lock, Users, MapPin, AlertTriangle, Siren, Camera, Radio, ShieldCheck, Zap, Activity, Navigation, Brain, Settings, BarChart3, Eye, EyeOff, Sparkles, Layers, X } from "lucide-react";

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [activeRole, setActiveRole] = useState<'student' | 'staff' | 'admin'>('student');
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#030611]">
      {/* Background Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-2"
        >
          <div className="bg-blue-600/20 p-1.5 rounded-lg border border-blue-500/30">
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">CampusSync</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-blue-400 transition-colors">Getting started</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Safety Tools</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Documentation</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowLogin(true)} 
            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            Sign in
          </button>
          <button 
            onClick={() => setShowLogin(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold transition-all active:scale-95 shadow-md shadow-blue-900/20"
          >
            Get started
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative z-10 pt-8 pb-20 px-6 max-w-7xl mx-auto"
      >
        {/* Highlighted Hero Box */}
        <div className="relative rounded-3xl bg-[#080d1a] border border-blue-900/40 overflow-hidden shadow-2xl shadow-blue-950/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
            {/* Left Content */}
            <div className="p-8 md:p-16 flex flex-col justify-center z-10 bg-gradient-to-r from-[#080d1a] via-[#080d1a]/95 to-transparent">
              <div className="flex items-center gap-2 mb-6">
                <Shield className="w-6 h-6 text-blue-400" />
                <span className="font-bold text-lg tracking-wide text-blue-300">CampusSync</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-4">
                CAMPUSSYNC
              </h1>

              <p className="text-xs md:text-sm text-zinc-400 font-medium tracking-wide uppercase mb-10 max-w-md leading-relaxed">
                Together for a safer campus. The ultimate protection and alert infrastructure for modern educational institutions.
              </p>

              <div className="flex flex-wrap gap-4 items-center">
                <button 
                  onClick={() => setShowLogin(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold text-sm transition-all active:scale-95 shadow-lg shadow-blue-900/30 border border-blue-500/20 cursor-pointer"
                >
                  Get Started
                </button>
                <button 
                  onClick={() => setShowLogin(true)}
                  className="bg-[#0c1222] hover:bg-[#111a30] border border-blue-500/30 text-blue-300 px-8 py-3 rounded-full font-bold text-sm transition-all active:scale-95 shadow-lg cursor-pointer"
                >
                  View Demo
                </button>
              </div>
            </div>

            {/* Right Graphic / Image */}
            <div className="relative min-h-[300px] lg:min-h-full overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-transparent via-[#080d1a]/50 to-[#080d1a] z-10" />
              <img 
                src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop" 
                alt="University Campus at Night" 
                className="absolute inset-0 w-full h-full object-cover object-center opacity-60 mix-blend-luminosity filter contrast-125"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </motion.main>

      {/* Our Services Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 pt-16 pb-8 px-6 max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="inline-block bg-[#090d16] border border-blue-500/30 text-blue-400 px-8 py-3 rounded-full font-extrabold text-2xl md:text-3xl tracking-tight shadow-lg shadow-blue-900/15">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: AlertTriangle,
              title: "Incident Reporting",
              desc: "One-tap hazard and emergency reporting with automatic geolocation and rapid response coordination."
            },
            {
              icon: Siren,
              title: "Emergency SOS",
              desc: "Instant panic alert dispatched directly to on-campus security teams and first responders in seconds."
            },
            {
              icon: MapPin,
              title: "Live Campus Map",
              desc: "Real-time interactive safety heatmaps, safe walking corridors, and blue light emergency tower locations."
            },
            {
              icon: Camera,
              title: "Event Cameras",
              desc: "AI-powered perimeter monitoring and intelligent crowd density alert systems during university gatherings."
            },
            {
              icon: Radio,
              title: "Community Hub",
              desc: "Unified broadcast channel for instant campus alerts, severe weather advisories, and student check-ins."
            },
            {
              icon: ShieldCheck,
              title: "24/7 Faculty Support",
              desc: "Dedicated direct hotline connecting students with on-call campus safety officers and crisis counselors."
            }
          ].map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-2xl bg-[#080d1a] border border-blue-900/40 p-8 text-center hover:bg-[#0c1326] hover:border-blue-500/40 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] shadow-xl flex flex-col items-center justify-between"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/[0.02] to-transparent rounded-2xl pointer-events-none" />
                
                <div>
                  {/* Metallic Blue-Silver Sphere Icon Badge */}
                  <div className="w-14 h-14 rounded-full bg-gradient-to-b from-blue-950 via-[#0e172a] to-[#040817] border border-blue-500/30 flex items-center justify-center shadow-inner mx-auto mb-6 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-6 h-6 text-blue-400 drop-shadow" />
                  </div>

                  <h3 className="font-bold text-white text-lg tracking-tight mb-3">
                    {service.title}
                  </h3>

                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed max-w-[280px] mx-auto">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Key Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 pt-8 pb-8 px-6 max-w-7xl mx-auto mb-8"
      >
        <div className="text-center mb-10">
          <h2 className="inline-block bg-[#090d16] border border-blue-500/30 text-blue-400 px-8 py-3 rounded-full font-extrabold text-2xl md:text-3xl tracking-tight shadow-lg shadow-blue-900/15">
            Key Stats
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 lg:gap-4 max-w-6xl mx-auto">
          {[
            { value: "10k+", label: "Students Protected" },
            { value: "2k+", label: "Campuses Connected" },
            { value: "1k+", label: "Active Alerts" },
            { value: "5k+", label: "Rapid Responses" },
            { value: "98%", label: "Safety Score" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#080d1a] border border-blue-900/40 rounded-xl p-4 md:p-5 text-center flex flex-col justify-center hover:border-blue-500/40 hover:bg-[#0c1326] hover:shadow-[0_0_15px_rgba(59,130,246,0.08)] transition-all shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/[0.02] to-transparent pointer-events-none" />
              <div className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-1 group-hover:scale-105 group-hover:text-blue-400 transition-colors">
                {stat.value}
              </div>
              <div className="text-[11px] md:text-xs text-zinc-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 pt-4 pb-16 px-6 max-w-7xl mx-auto mb-24"
      >
        <div className="relative rounded-3xl bg-[#080d1a] border border-blue-900/40 overflow-hidden shadow-2xl shadow-blue-950/20 py-16 px-6 md:px-12">
          {/* Background Long Exposure Highway/Road Graphic */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1508873696983-2df529a3c882?q=80&w=1600&auto=format&fit=crop"
              alt="Speed and Security Light Trails"
              className="w-full h-full object-cover object-bottom opacity-20 filter contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/85 to-[#080d1a]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-600/15 blur-[100px] rounded-full" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="inline-block bg-[#090d16] border border-blue-500/30 text-blue-400 px-8 py-3 rounded-full font-extrabold text-2xl md:text-3xl tracking-tight shadow-lg shadow-blue-900/15 mb-4">
                How It Works
              </h2>
              <p className="text-xs md:text-sm text-zinc-400 max-w-lg mx-auto font-medium">
                Rapid emergency response loop built to protect students from threat to resolution.
              </p>
            </div>

            {/* Horizontal Timeline Container */}
            <div className="relative">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-blue-950/40 via-blue-500/30 to-blue-950/40 z-0 border-t border-dashed border-blue-500/20" />

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-6 relative z-10">
                {[
                  {
                    icon: AlertTriangle,
                    step: "01",
                    title: "Instant Reporting",
                    desc: "One-tap hazard or crisis check-in via mobile."
                  },
                  {
                    icon: Siren,
                    step: "02",
                    title: "Emergency SOS",
                    desc: "High-priority alert sent to nearest officers."
                  },
                  {
                    icon: Navigation,
                    step: "03",
                    title: "Live Campus Mapping",
                    desc: "Real-time routing & safe corridor lighting."
                  },
                  {
                    icon: Zap,
                    step: "04",
                    title: "98% Faster Alert",
                    desc: "AI triage dispatches response in under 3s."
                  },
                  {
                    icon: ShieldCheck,
                    step: "05",
                    title: "24/7 Campus Overwatch",
                    desc: "Continuous university safety net active."
                  }
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.15 }}
                      className="flex flex-col items-center text-center group"
                    >
                      {/* Metallic Blue-Silver Sphere Badge */}
                      <div className="relative mb-6">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-b from-blue-500/40 via-blue-950/50 to-zinc-950 p-[1px] shadow-2xl group-hover:scale-110 transition-transform duration-300">
                          <div className="w-full h-full rounded-full bg-gradient-to-b from-zinc-900 via-zinc-950 to-black flex items-center justify-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/5 rounded-t-full pointer-events-none" />
                            <IconComp className="w-6 h-6 text-blue-400 drop-shadow-md" />
                          </div>
                        </div>
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-blue-600 text-white font-extrabold text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider shadow-[0_0_8px_rgba(37,99,235,0.4)]">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="font-extrabold text-white text-base md:text-lg tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-xs text-zinc-400 max-w-[160px] leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* From Fragmented Chaos to Unified Clarity Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 pt-4 pb-16 px-6 max-w-7xl mx-auto mb-24"
      >
        <div className="relative rounded-3xl bg-[#080d1a] border border-blue-900/40 overflow-hidden shadow-2xl shadow-blue-950/20 p-8 md:p-16">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1e40af_1px,transparent_1px)] [background-size:24px_24px] z-0" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-blue-400 font-extrabold text-xs tracking-widest uppercase mb-4 block">
                Why CampusSync
              </span>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-[1.1]">
                From Fragmented Chaos <br />
                to Unified Clarity.
              </h2>
              
              <p className="text-sm md:text-base text-zinc-400 font-medium leading-relaxed mb-8 max-w-2xl">
                When a campus relies on scattered emails, physical complaint books, and delayed word-of-mouth, safety risks increase and simple everyday issues go ignored. CampusSync replaces this friction with a single, intelligent nerve center. By seamlessly connecting students, staff, and administration in real time, we turn isolated campus incidents into instant, accountable solutions.
              </p>
              
              <div>
                <button 
                  onClick={() => setShowLogin(true)}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-sm transition-all active:scale-95 shadow-lg shadow-blue-900/30 border border-blue-500/20 cursor-pointer"
                >
                  Start Your Journey
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            
            {/* Right Column: Visual Dashboard / Control Center Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-blue-900/40 shadow-2xl bg-[#030611] aspect-[4/3] flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop"
                  alt="Modern Intelligent Control Nerve Center"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity filter contrast-125"
                />
                {/* Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-600/15 blur-[60px] rounded-full pointer-events-none" />
                
                {/* Ambient UI Element overlay for depth */}
                <div className="absolute bottom-6 left-6 right-6 z-20 bg-black/80 backdrop-blur-md border border-blue-950/40 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#3b82f6] animate-pulse" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Nerve Center Status</div>
                      <div className="text-xs font-bold text-white">Active Operational Overwatch</div>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500">SYS_OK_v2</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* AI Transformation Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 pt-4 pb-16 px-6 max-w-7xl mx-auto mb-24"
      >
        <div className="relative rounded-3xl bg-[#080d1a] border border-blue-900/40 overflow-hidden shadow-2xl shadow-blue-950/20 min-h-[520px] flex flex-col lg:flex-row items-stretch">
          
          {/* Left Column: Rich AI Futuristic Visual Graphic */}
          <div className="relative lg:w-1/2 min-h-[300px] lg:min-h-full overflow-hidden flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"
              alt="AI Neural Tech Grid"
              className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity filter contrast-125"
            />
            {/* Elegant overlay gradients to bleed into dark container */}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-[#080d1a] via-[#080d1a]/40 to-[#080d1a]" />
            <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
            
            {/* Interactive/Decorative Graphic Overlay */}
            <div className="relative z-10 p-8 text-center lg:text-left">
              <span className="text-blue-400 font-extrabold text-xs tracking-widest uppercase mb-2 block">
                Next-Gen Infrastructure
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight max-w-sm">
                Powering safer environments through predictive intelligence.
              </h3>
            </div>
          </div>

          {/* Right Column: AI Transformation Features Content Box */}
          <div className="lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-[#050914] relative z-10 border-t lg:border-t-0 lg:border-l border-blue-900/30">
            <div className="mb-10">
              <span className="text-blue-400 font-extrabold text-xs tracking-widest uppercase mb-4 block">
                AI Transformation
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white mb-4 leading-tight">
                Moving with the Times,<br />Moving with You.
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-pulse" />
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { icon: Brain, label: "Predictive Safety" },
                { icon: Zap, label: "Smart Reporting" },
                { icon: Settings, label: "Auto Dispatch" },
                { icon: BarChart3, label: "Live Analytics" },
                { icon: Eye, label: "Threat Detection" },
                { icon: Layers, label: "Optimization" }
              ].map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="flex flex-col items-center text-center group">
                    {/* Metallic Blue-Silver Sphere Badge matching the visual design */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-b from-blue-500/40 via-blue-950/50 to-zinc-950 p-[1px] shadow-lg mb-3 group-hover:scale-105 transition-transform duration-300">
                      <div className="w-full h-full rounded-full bg-gradient-to-b from-zinc-900 via-zinc-950 to-black flex items-center justify-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/5 rounded-t-full pointer-events-none" />
                        <IconComponent className="w-6 h-6 text-blue-400 drop-shadow-md" />
                      </div>
                    </div>
                    <span className="text-xs md:text-sm font-bold text-zinc-300 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </motion.section>

      {/* Join the Network Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 pt-4 pb-24 px-6 max-w-7xl mx-auto"
      >
        <div className="relative rounded-3xl bg-[#080d1a] border border-blue-900/40 overflow-hidden shadow-2xl shadow-blue-950/20">
          {/* Subtle Grid Background Pattern */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#1e40af_1px,transparent_1px)] [background-size:32px_32px] z-0" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Column: Text & CTA */}
            <div className="p-8 md:p-16 flex flex-col justify-center z-10 bg-gradient-to-r from-[#080d1a] via-[#080d1a]/95 to-transparent">
              <span className="text-blue-400 font-extrabold text-xs tracking-widest uppercase mb-4 block">
                Join the Network
              </span>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white mb-6 leading-tight">
                Collaborate. Respond. Succeed.<br />
                Your Integrated Portal.
              </h2>
              
              <p className="text-sm md:text-base text-zinc-400 font-medium leading-relaxed mb-8 max-w-xl">
                Access the tools tailored to your role. Whether you are reporting an issue, coordinating a response, or managing the entire grid, stay connected.
              </p>
              
              <div>
                <button 
                  onClick={() => setShowLogin(true)}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white border border-blue-400/20 px-8 py-4 rounded-full font-extrabold text-sm transition-all active:scale-95 shadow-xl shadow-blue-900/30 group cursor-pointer"
                >
                  Join Us
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Right Column: Visual Component showing collaborative desk/workplace image styled to integrate perfectly */}
            <div className="relative min-h-[300px] lg:min-h-full overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-transparent via-[#080d1a]/50 to-[#080d1a] z-10" />
              <img
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"
                alt="Global Cyber Network Connection"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen filter contrast-125 brightness-90"
              />
              {/* Blue overlay tint */}
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay z-20 pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-black/85 backdrop-blur-md border border-blue-950/40 rounded-xl p-4 flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#3b82f6] animate-pulse" />
                <span className="text-[11px] font-bold tracking-wider text-zinc-200 uppercase">Interactive Grid Portal Enabled</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* High-Fidelity Resend-Style Sign In Screen */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#030611]"
          >
            {/* Elegant fluid metallic silk fainted background wave */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1400&auto=format&fit=crop"
                alt="Wavy abstract cyber grid lines"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-screen"
              />
              {/* Overlay dark gradients to blend background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#030611] via-blue-950/15 to-[#030611]" />
            </div>

            {/* Back Button in Top-Left (Matches Resend's Minimalist '< Home' style) */}
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-8 left-8 z-20 flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              Home
            </button>

            {/* Centered Login Card Container */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
              className="relative w-full max-w-[420px] z-10 px-4 py-8"
            >
              {/* Centered Shield Logo */}
              <div className="flex justify-center mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#0c1324] border border-blue-500/30 flex items-center justify-center shadow-md shadow-blue-900/20">
                  <Shield className="w-5 h-5 text-blue-400" />
                </div>
              </div>

              {/* Title & Subtitle */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
                  Log in to CampusSync
                </h2>
                <p className="text-xs text-zinc-400 font-medium">
                  Don't have an account?{" "}
                  <button
                    onClick={() => setShowLogin(false)}
                    className="text-white hover:underline transition-colors font-semibold cursor-pointer"
                  >
                    Sign up
                  </button>
                  .
                </p>
              </div>

              {/* Google and GitHub Buttons Side-By-Side (Matching Resend layout) */}
              <div className="grid grid-cols-2 gap-3.5 mb-2">
                <button
                  onClick={() => setShowLogin(false)}
                  className="flex items-center justify-center gap-2 bg-zinc-900/60 hover:bg-zinc-800/80 border border-white/5 py-3 rounded-xl text-xs font-semibold text-zinc-200 transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  Log in with Google
                </button>
                <button
                  onClick={() => setShowLogin(false)}
                  className="flex items-center justify-center gap-2 bg-zinc-900/60 hover:bg-zinc-800/80 border border-white/5 py-3 rounded-xl text-xs font-semibold text-zinc-200 transition-all cursor-pointer"
                >
                  <Github className="w-4 h-4 text-zinc-200" />
                  Log in with GitHub
                </button>
              </div>

              {/* Or Separator (Centered text with border dividers) */}
              <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="flex-shrink mx-4 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">or</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              {/* Form Input Fields */}
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-2 ml-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="alan.turing@example.com"
                    className="w-full bg-[#090d16] border border-white/5 focus:border-blue-500/30 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:bg-[#0c1222]/50 transition-all font-medium"
                    required
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2 ml-1">
                    <label className="block text-xs font-bold text-zinc-400">
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-xs font-bold text-zinc-500 hover:text-white transition-colors"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      className="w-full bg-[#090d16] border border-white/5 focus:border-blue-500/30 rounded-xl px-4 py-3 pr-12 text-sm text-white placeholder-zinc-600 focus:outline-none focus:bg-[#0c1222]/50 transition-all font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  onClick={() => setShowLogin(false)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-900/20 active:scale-[0.98] mt-6 cursor-pointer"
                >
                  Log In
                </button>
              </form>

              {/* Footer Policies */}
              <p className="text-[11px] text-zinc-600 text-center mt-8 leading-relaxed">
                By signing in, you agree to our{" "}
                <a href="#" className="hover:text-zinc-400 transition-colors underline">
                  Terms
                </a>{" "}
                and{" "}
                <a href="#" className="hover:text-zinc-400 transition-colors underline">
                  Privacy Policy
                </a>
                .
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
