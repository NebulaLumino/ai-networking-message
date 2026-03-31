"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function NetworkingMessagePage() {
  const [form, setForm] = useState({
    targetName: "",
    targetRole: "",
    targetCompany: "",
    yourValueProp: "",
    goal: "",
    channel: "",
    priorConnection: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Target Person:** ${form.targetName || "Not specified"}
**Their Role:** ${form.targetRole || "Not specified"}
**Their Company:** ${form.targetCompany || "Not specified"}
**Your Value Proposition:** ${form.yourValueProp || "Not specified"}
**Your Goal:** ${form.goal || "Not specified"}
**Preferred Channel:** ${form.channel || "Not specified"}
**Prior Connection:** ${form.priorConnection || "None / First contact"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(60, 70%, 55%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(60, 70%, 55%)" }}>🤝 Networking Message Generator</h1>
          <p className="text-gray-400 text-sm mt-1">Craft personalized, authentic networking messages that create genuine connection</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(60, 70%, 55%)" }}>Target Person&apos;s Name *</label>
                <input type="text" name="targetName" value={form.targetName} onChange={handleChange} required placeholder="e.g., Sarah Chen" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(60, 70%, 55%)" }}>Their Role / Title *</label>
                <input type="text" name="targetRole" value={form.targetRole} onChange={handleChange} required placeholder="e.g., Senior Product Manager at Stripe" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(60, 70%, 55%)" }}>Their Company</label>
                <input type="text" name="targetCompany" value={form.targetCompany} onChange={handleChange} placeholder="e.g., Stripe" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(60, 70%, 55%)" }}>Your Value Proposition *</label>
                <textarea name="yourValueProp" value={form.yourValueProp} onChange={handleChange} required rows={3} placeholder="What do you bring to the conversation? What makes you interesting to this person?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(60, 70%, 55%)" }}>Your Goal *</label>
                <select name="goal" value={form.goal} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-yellow-500/60">
                  <option value="">Select goal</option>
                  <option value="advice">Get Career Advice</option>
                  <option value="referral">Get a Referral</option>
                  <option value="introduction">Get an Introduction</option>
                  <option value="job">Explore Job Opportunities</option>
                  <option value="collaboration">Propose Collaboration</option>
                  <option value="informational">Informational Interview</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(60, 70%, 55%)" }}>Preferred Channel</label>
                <select name="channel" value={form.channel} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-yellow-500/60">
                  <option value="">No preference</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="email">Email</option>
                  <option value="twitter">X / Twitter DM</option>
                  <option value="warm-intro">Warm Introduction</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(60, 70%, 55%)" }}>Prior Connection</label>
                <input type="text" name="priorConnection" value={form.priorConnection} onChange={handleChange} placeholder="e.g., Met at conference, mutual connection" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-500/60" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-black transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(60, 70%, 40%)" : "hsl(60, 70%, 55%)" }}>
                {loading ? "Generating Messages..." : "Generate Networking Messages"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(60, 70%, 55%)" }}>Your Networking Messages</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">🤝</div><p className="text-sm">Your messages will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
