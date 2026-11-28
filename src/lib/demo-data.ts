import { modules as mockModules, videos as mockVideos } from "@/lib/mock-data";

/**
 * Réponses fictives servies uniquement en mode démo (cookie dx-demo=1).
 * Aucune donnée réelle n'est lue ni écrite. Les valeurs sont volontairement
 * arrondies et cohérentes entre elles, pour que l'interface soit lisible.
 */

export function demoStudentModules() {
  const totalVideos = mockModules.reduce((s, m) => s + m.videos, 0);
  const totalWatched = Math.round(totalVideos * 0.62);

  const next = mockVideos.find((v) => !v.completed) ?? mockVideos[0];
  const nextModule = mockModules.find((m) => m.id === next?.moduleId);

  return {
    modules: mockModules.map((m) => ({
      id: m.id,
      title: m.title,
      title_short: m.titleShort ?? m.title,
      description: m.description ?? "",
      videos: m.videos,
      duration: m.duration,
      level: m.level ?? "Débutant",
      progress: m.progress,
      status: m.status ?? "locked",
      color_from: m.color?.from ?? "#6366F1",
      color_to: m.color?.to ?? "#8B5CF6",
    })),
    nextVideo: next
      ? {
          id: next.id,
          moduleId: next.moduleId,
          title: next.title,
          duration: next.duration,
          moduleTitle: nextModule?.title ?? "",
          moduleProgress: nextModule?.progress ?? 0,
        }
      : null,
    stats: { totalVideos, totalWatched },
  };
}

export function demoAdminStats() {
  const days = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
  const counts = [2, 5, 3, 8, 6, 11, 4];
  const daily = counts.map((count, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { day: days[d.getDay()], count };
  });

  const colors = ["#06b6d4", "#6366f1", "#ec4899", "#f59e0b", "#22c55e", "#a855f7"];

  return {
    total: 39,
    pending: 6,
    active: 31,
    blocked: 2,
    admins: 1,
    daily,
    moduleCompletion: mockModules.map((m, i) => ({
      name: m.title.length > 20 ? m.title.slice(0, 20) + "..." : m.title,
      completions: Math.round(m.videos * 2.4),
      color: colors[i % colors.length],
    })),
    totalVideos: mockModules.reduce((s, m) => s + m.videos, 0),
    totalProgress: Math.round(mockModules.reduce((s, m) => s + m.videos, 0) * 0.62),
  };
}

export function demoStudentResources() {
  return {
    resources: [
      { id: "r1", type: "prompt", title: "Master Prompt — Landing page SaaS", description: "Structure de prompt complète pour générer une landing page professionnelle.", module_id: "2" },
      { id: "r2", type: "pdf", title: "Guide — Installation de VS Code + IA", description: "Le PDF du module 1, à garder sous la main.", module_id: "1" },
      { id: "r3", type: "code", title: "Template — Agent n8n de veille", description: "Workflow prêt à importer dans n8n.", module_id: "3" },
      { id: "r4", type: "template", title: "Notion — Suivi de projet IA", description: "Tableau de bord de projet, prêt à dupliquer.", module_id: "2" },
    ],
  };
}

