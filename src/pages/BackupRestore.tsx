import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { Button } from "../components/ui/button";
import { exportBackup, importBackup } from "../lib/db";

export default function BackupRestore() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [message, setMessage] = useState("");

  const handleExport = async (format: "encrypted" | "json") => {
    setExporting(true);
    try {
      const data = await exportBackup();
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `memoryvault-backup-${Date.now()}.${format === "encrypted" ? "enc" : "json"}`;
      a.click();
      URL.revokeObjectURL(url);
      setMessage("Backup exported successfully!");
    } catch {
      setMessage("Failed to export backup");
    }
    setExporting(false);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      await importBackup(data);
      setMessage("Backup imported successfully! Refresh to see changes.");
    } catch {
      setMessage("Failed to import backup. Check file format.");
    }
    setImporting(false);
  };

  return (
    <div className="min-h-screen animated-gradient p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          className="font-display text-4xl md:text-5xl font-bold text-purple-400 mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Backup & Restore
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-heading text-lg font-semibold text-gray-200 mb-2">
              Export Backup
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Download all your diaries and entries
            </p>
            <div className="space-y-3">
              <Button
                variant="secondary"
                className="w-full justify-center"
                onClick={() => handleExport("encrypted")}
                disabled={exporting}
              >
                {exporting ? "Exporting..." : "🔒 Export Encrypted"}
              </Button>
              <Button
                variant="secondary"
                className="w-full justify-center"
                onClick={() => handleExport("json")}
                disabled={exporting}
              >
                {exporting ? "Exporting..." : "📄 Export JSON"}
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-heading text-lg font-semibold text-gray-200 mb-2">
              Import Backup
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Restore from a backup file
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.enc"
              onChange={handleImport}
              className="hidden"
            />
            <Button
              variant="secondary"
              className="w-full justify-center"
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
            >
              {importing ? "Importing..." : "📂 Import Backup"}
            </Button>
          </motion.div>
        </div>

        {message && (
          <motion.div
            className="glass-card p-4 text-center text-sm text-gray-300"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {message}
          </motion.div>
        )}
      </div>
    </div>
  );
}
