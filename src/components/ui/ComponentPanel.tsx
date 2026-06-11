import { motion } from "framer-motion";
import { Button } from "./button";
import { Badge } from "./Badge";
import { Card } from "./Card";

type SectionItem = { label: string; variant?: string };

const COMPONENT_SECTIONS: { title: string; items: SectionItem[] }[] = [
  {
    title: "Buttons",
    items: [
      { label: "Primary", variant: "primary" },
      { label: "Secondary", variant: "secondary" },
      { label: "Ghost", variant: "ghost" },
      { label: "Outline", variant: "outline" },
    ],
  },
  {
    title: "Badges",
    items: [
      { label: "New", variant: "new" },
      { label: "Favorite", variant: "favorite" },
      { label: "Locked", variant: "locked" },
      { label: "Capsule", variant: "capsule" },
      { label: "Important", variant: "important" },
    ],
  },
  {
    title: "Cards",
    items: [
      { label: "Default Card" },
      { label: "Glow Card" },
    ],
  },
];

export function ComponentPanel() {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111122] shadow-2xl p-6 space-y-6">
      {/* Logo Section */}
      <motion.div
        className="text-center pb-4 border-b border-white/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-purple-600 to-purple-800 flex items-center justify-center mx-auto mb-2 border border-purple-400/30">
          <span className="text-xl">📔</span>
        </div>
        <h2 className="font-display text-lg text-gold font-bold">MemoryVault</h2>
        <p className="text-[10px] text-gray-600 mt-0.5">Your Memories. Your Story. Your Vault.</p>
      </motion.div>

      {/* Component Sections */}
      {COMPONENT_SECTIONS.map((section) => (
        <div key={section.title}>
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
            {section.title}
          </h3>
          <div className="space-y-2">
            {section.title === "Buttons" && section.items.map((item) => (
              <div key={item.label}>
                <Button
                  variant={(item.variant || "primary") as any}
                  size="sm"
                  className="w-full text-xs"
                >
                  {item.label}
                </Button>
              </div>
            ))}
            {section.title === "Badges" && (
              <div className="flex flex-wrap gap-2">
                {section.items.map((item) => (
                  <Badge key={item.label} variant={(item.variant || "new") as any} />
                ))}
              </div>
            )}
            {section.title === "Cards" && (
              <div className="space-y-2">
                <Card className="!p-4">
                  <p className="text-xs text-gray-400">Default card content</p>
                </Card>
                <Card glow className="!p-4">
                  <p className="text-xs text-gray-400">Glowing card content</p>
                </Card>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
