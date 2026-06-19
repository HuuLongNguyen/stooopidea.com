export type Language = "en" | "vi";

export interface Translations {
  siteTitle: string;
  siteTagline: string;
  siteSubtitle: string;
  submitButton: string;
  heroBadge: string;
  heroLine1: string;
  heroHighlight: string;
  heroLine2: string;
  heroSubtitle: string;
  statsProjects: string;
  statsUpvotes: string;
  statsAvgLabel: string;
  allProjects: string;
  total: string;
  visit: string;
  noScreenshot: string;
  scoreLabels: Record<number, string>;
  modalTitle: string;
  modalSubtitle: string;
  modalNameLabel: string;
  modalNamePlaceholder: string;
  modalUrlLabel: string;
  modalUrlPlaceholder: string;
  modalUselessnessLabel: string;
  modalScaleMin: string;
  modalScaleMax: string;
  modalCancel: string;
  modalSubmit: string;
  footer: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    siteTitle: "Stooopidea",
    siteTagline: "/stuːpɪˈdiːə/",
    siteSubtitle: "The internet's home for digital garbage",
    submitButton: "+ Submit a Stooopidea",

    heroBadge: "Proudly not solving real problems",
    heroLine1: "The internet's finest",
    heroHighlight: "stooopid ideas",
    heroLine2: "",
    heroSubtitle:
      "Built for fun, solving problems that absolutely nobody has.",

    statsProjects: "Stooopideas",
    statsUpvotes: "Pity Votes",
    statsAvgLabel: "Avg Stooopid Score",

    allProjects: "All Stooopideas",
    total: "total",

    visit: "Witness the madness →",
    noScreenshot: "No screenshot yet",

    scoreLabels: {
      9: "Peak Stooopid",
      7: "Very Stooopid",
      5: "Somewhat Stooopid",
      0: "Barely Stooopid",
    },

    modalTitle: "Submit a Stooopidea",
    modalSubtitle: "Drop your finest digital garbage into the archive",
    modalNameLabel: "Project Name",
    modalNamePlaceholder: "e.g. AI Sock Sorter Pro",
    modalUrlLabel: "URL",
    modalUrlPlaceholder: "https://my-stooopid-app.vercel.app",
    modalUselessnessLabel: "Stooopidity Score",
    modalScaleMin: "Mildly stooopid",
    modalScaleMax: "Criminally stooopid",
    modalCancel: "Never mind",
    modalSubmit: "Submit Stooopidea",

    footer:
      "Stooopidea · No real problems were solved in the making of this site",
  },

  vi: {
    siteTitle: "Stooopidea",
    siteTagline: "/stuːpɪˈdiːə/",
    siteSubtitle: "Kho lưu trữ rác số của internet",
    submitButton: "+ Nộp Stooopidea",

    heroBadge: "Vì đời ngắn, hãy code thứ vô nghĩa",
    heroLine1: "Những ý tưởng",
    heroHighlight: "'stooopid' rực rỡ",
    heroLine2: "nhất cõi mạng",
    heroSubtitle:
      "Code bằng hệ tâm linh, deploy bằng sự liều lĩnh, để giải quyết những bài toán mà... không ai gặp phải.",

    statsProjects: "Stooopideas",
    statsUpvotes: "Lượt cười chê",
    statsAvgLabel: "Điểm Stooopid TB",

    allProjects: "Tất Cả Stooopideas",
    total: "tổng cộng",

    visit: "Chiêm ngưỡng sự vô tri →",
    noScreenshot: "Chưa có ảnh chụp",

    scoreLabels: {
      9: "Đỉnh Cao Stooopid",
      7: "Rất Stooopid",
      5: "Hơi Stooopid",
      0: "Vừa Đủ Stooopid",
    },

    modalTitle: "Nộp Stooopidea",
    modalSubtitle: "Đề cử rác số của bạn vào kho lưu trữ vĩ đại",
    modalNameLabel: "Tên Dự Án",
    modalNamePlaceholder: "vd: AI Phân Loại Tất",
    modalUrlLabel: "Đường Dẫn",
    modalUrlPlaceholder: "https://stooopidea-cua-toi.vercel.app",
    modalUselessnessLabel: "Điểm Stooopid",
    modalScaleMin: "Hơi stooopid",
    modalScaleMax: "Stooopid tột đỉnh",
    modalCancel: "Thôi kệ",
    modalSubmit: "Nộp Vào Kho!",

    footer:
      "Stooopidea · Không có bài toán thực sự nào được giải quyết ở đây",
  },
};
