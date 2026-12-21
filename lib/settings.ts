import fs from "fs";
import path from "path";
import yaml from "js-yaml";

const SETTINGS_DIR = path.join(process.cwd(), "content/settings");

function loadYml<T>(filename: string, defaults: T): T {
  const filePath = path.join(SETTINGS_DIR, filename);
  if (!fs.existsSync(filePath)) return defaults;
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return { ...defaults, ...(yaml.load(raw) as Partial<T>) };
  } catch {
    return defaults;
  }
}

export type HomeSettings = {
  catchphrase: string;
  since: string;
  subtext: string;
};

export type AboutSettings = {
  description: string;
  memberCount: string;
  location: string;
  establishedYear: string;
};

export type JoinSettings = {
  description: string;
  formUrl: string;
};

export type SnsSettings = {
  facebook: string;
  twitter: string;
};

export type FooterSettings = {
  copyright: string;
};

export async function getHomeSettings(): Promise<HomeSettings> {
  return loadYml<HomeSettings>("home.yml", {
    catchphrase: "知を磨き、次代の経営を拓く。",
    since: "SINCE 1952",
    subtext: "横浜国立大学経営者会は、卒業生有志により設立された経営者・実務家のための学びと交流の場です。半世紀以上にわたり、経営の知見を深め合い、社会への責任を果たす人材を輩出してきました。",
  });
}

export async function getAboutSettings(): Promise<AboutSettings> {
  return loadYml<AboutSettings>("about.yml", {
    description:
      "和田町会は、横浜国立大学の卒業生を中心に、企業経営者・実務家・研究者をもって構成される任意団体です。",
    memberCount: "約100名",
    location: "横浜市保土ケ谷区",
    establishedYear: "1952年",
  });
}

export async function getJoinSettings(): Promise<JoinSettings> {
  return loadYml<JoinSettings>("join.yml", {
    description:
      "入会を希望される方、活動にご関心をお持ちの方は、下記より入会案内をご請求ください。",
    formUrl: "#",
  });
}

export async function getSnsSettings(): Promise<SnsSettings> {
  return loadYml<SnsSettings>("sns.yml", {
    facebook: "#",
    twitter: "#",
  });
}

export async function getFooterSettings(): Promise<FooterSettings> {
  return loadYml<FooterSettings>("footer.yml", {
    copyright: "© 和田町会 横浜国立大学経営者会",
  });
}

export type ChairmanSettings = {
  name: string;
  title: string;
  photo: string;
  message: string;
};

export type HistoryItem = { year: string; event: string };
export type HistorySettings = { items: HistoryItem[] };

export type ActivityItem = { title: string; subtitle: string; description: string };
export type ActivitiesSettings = { items: ActivityItem[] };

export type VisionItem = { label: string; phrase: string };
export type VisionSettings = { items: VisionItem[] };

export type PrivacySettings = {
  title: string;
  updatedAt: string;
  intro: string;
  body: string;
};

export async function getChairmanSettings(): Promise<ChairmanSettings> {
  return loadYml<ChairmanSettings>("chairman.yml", {
    name: "",
    title: "会長",
    photo: "",
    message: "",
  });
}

export async function getHistorySettings(): Promise<HistorySettings> {
  return loadYml<HistorySettings>("history.yml", {
    items: [
      { year: "1952年", event: "和田町会 設立" },
      { year: "2002年", event: "創立50周年記念事業実施" },
    ],
  });
}

export async function getPrivacySettings(): Promise<PrivacySettings> {
  return loadYml<PrivacySettings>("privacy.yml", {
    title: "プライバシーポリシー",
    updatedAt: "",
    intro: "",
    body: "",
  });
}

export async function getVisionSettings(): Promise<VisionSettings> {
  return loadYml<VisionSettings>("vision.yml", {
    items: [
      { label: "ビジョン", phrase: "横浜国大から、次の時代を切り拓く経営者を。" },
      { label: "コミュニティ", phrase: "世代を超えてつながり、挑戦を支え合う。" },
      { label: "次世代育成", phrase: "挑戦する人を、挑戦してきた人が支える。" },
      { label: "母校への愛着", phrase: "和田町から始まる、新たな挑戦。" },
      { label: "起業家精神", phrase: "挑戦が、次の挑戦を生む。" },
      { label: "恩送り", phrase: "受け継ぐのは、経験と挑戦する心。" },
    ],
  });
}

export async function getActivitiesSettings(): Promise<ActivitiesSettings> {
  return loadYml<ActivitiesSettings>("activities.yml", {
    items: [
      { title: "交流", subtitle: "NETWORK", description: "起業家・大企業経営者が集うネットワークを通じ、出会いを生み出します。" },
      { title: "成長", subtitle: "GROWTH", description: "先輩起業家によるメンターサポートや勉強会を通じ、成長を後押しします。" },
      { title: "支援", subtitle: "SUPPORT", description: "応援ファンドやメンバー企業優待を通じ、事業の実務的なバックアップを行います。" },
    ],
  });
}
