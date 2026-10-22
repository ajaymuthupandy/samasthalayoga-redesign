import type { StaticImageData } from "next/image";
import { img } from "@/lib/images";

export type Teacher = {
  name: string;
  photo: StaticImageData;
  position?: string;
  tags: string[];
  bio: string[];
  link?: { label: string; href: string };
};

export const team: Teacher[] = [
  {
    name: "Troy McPeak",
    photo: img.teamTroy,
    position: "75% 20%",
    tags: ["E-RYT 500", "8,000+ hours", "Bali · Los Angeles"],
    bio: [
      "12+ years teaching full-time around the world, from studio classes to directing yoga teacher trainings.",
      "Also trained in Tai Chi Chuan, Reiki and Craniosacral Energy Work. A former bridge and highway engineer, he left that career to follow yoga and hasn’t looked back.",
    ],
    link: { label: "Chakra opening class", href: "https://www.youtube.com/watch?v=VWxJNlZZhk8" },
  },
  {
    name: "Kiara Armstrong",
    photo: img.teamKiara,
    tags: ["E-RYT 500", "4,000+ hours", "Lululemon ambassador"],
    bio: [
      "Has taught in studios, resorts, corporate offices and youth centres, to athletes, celebrities and beginners alike. Leading 200-hour trainings since 2016.",
      "Twenty years of practice, shaped by her time on the Yoga Journal events team, became her own style: Ki Yoga. She also brings functional anatomy, Thai massage and chakra theory to her training.",
    ],
  },
  {
    name: "Athena Bkr",
    photo: img.teamAthena,
    position: "center 30%",
    tags: ["E-RYT 500", "Rishikesh Yog Peeth", "Trauma-sensitive yoga"],
    bio: [
      "Her classes centre on breath, body and movement, respecting each person’s alignment and safety, with a special focus on trauma-sensitive teaching.",
      "A seeker since the age of 14, she trained in Rishikesh in 2015. Three months of ashram life opened the way to self-discovery, which she now shares with her students.",
    ],
  },
  {
    name: "Richard-Hubert Clarke",
    photo: img.teamRichardHubert,
    tags: ["4,000+ hours", "Kung Fu black sash", "Philosophy"],
    bio: [
      "Has taught 4,000+ hours of commercial and private classes and led advanced workshops for top yogis, backed by years of study in philosophy.",
      "A Southern Mantis Kung Fu black sash, he found yoga after illness from intense martial training. Birmingham-born, he is also a filmmaker and the author of the thriller Equation.",
    ],
    link: { label: "Samasthala practice videos", href: "https://www.youtube.com/results?search_query=samasthala+yoga" },
  },
  {
    name: "Lauren Brown",
    photo: img.teamLauren,
    position: "center 30%",
    tags: ["E-RYT 500", "15+ years’ practice", "Yoga Nidra · Meditation"],
    bio: [
      "Based in Hawaii, she began her academic study of Yoga and Tantra at DePaul University in 2010 and has taught worldwide since.",
      "Her passion is stillness: yoga nidra and meditation. Time as a Theravada Buddhist nun in 2018 deeply shapes her teaching and way of life.",
    ],
  },
];
