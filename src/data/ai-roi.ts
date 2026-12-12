// Productivity effects of generative AI measured in controlled studies.
// Every figure is taken from the cited publication. Before changing a value,
// check it against the source and keep the wording of what was measured.

export interface AiRoiStudy {
  task: string;
  value: number; // percent, drives the bar length
  display: string;
  metric: string;
  extra: string;
  source: string;
  url: string;
}

export const AI_ROI_STUDIES: AiRoiStudy[] = [
  {
    task: "Programmieren",
    value: 55.8,
    display: "55,8 %",
    metric: "schneller erledigt",
    extra: "95 Entwickler, kontrolliertes Experiment",
    source: "Peng et al. (2023), Microsoft Research / GitHub",
    url: "https://arxiv.org/abs/2302.06590",
  },
  {
    task: "Texte schreiben",
    value: 40,
    display: "40 %",
    metric: "weniger Zeit",
    extra: "453 Fachkräfte, Qualität +18 %",
    source: "Noy & Zhang, MIT (Science, 2023)",
    url: "https://doi.org/10.1126/science.adh2586",
  },
  {
    task: "Beratungsaufgaben",
    value: 25.1,
    display: "25,1 %",
    metric: "schneller erledigt",
    extra: "758 BCG-Berater, 12,2 % mehr Aufgaben",
    source: "Dell'Acqua et al., Harvard Business School (2023)",
    url: "https://papers.ssrn.com/abstract=4573321",
  },
  {
    task: "Kundenservice",
    value: 15,
    display: "15 %",
    metric: "mehr gelöste Anfragen pro Stunde",
    extra: "über 5.000 Servicekräfte, Neulinge +30 %",
    source: "Brynjolfsson, Li & Raymond (Quarterly Journal of Economics, 2025)",
    url: "https://doi.org/10.1093/qje/qjae044",
  },
];

// Same Harvard/BCG study: on a task outside what the AI does well,
// consultants with AI were 19 percentage points less often correct.
export const AI_ROI_CAVEAT = {
  value: "−19 Prozentpunkte",
  text: "richtige Lösungen, wenn KI bei einer Aufgabe außerhalb ihrer Stärken eingesetzt wurde",
  source: "Dell'Acqua et al., Harvard Business School (2023)",
  url: "https://papers.ssrn.com/abstract=4573321",
};
