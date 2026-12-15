import aboutHero from "@/assets/images/about-hero.webp";
import atelier1 from "@/assets/images/atelier-1.webp";
import atelier2 from "@/assets/images/atelier-2.webp";
import atelier3 from "@/assets/images/atelier-3.webp";
import atelier4 from "@/assets/images/atelier-4.webp";
import blogClimatisation from "@/assets/images/blog-climatisation.webp";
import blogMachinesACafe from "@/assets/images/blog-machines-a-cafe.webp";
import blogSavMarques from "@/assets/images/blog-sav-marques.webp";
import audienceMarques from "@/assets/images/audience-marques.webp";
import audienceParticuliers from "@/assets/images/audience-particuliers.webp";
import heroClimatisation from "@/assets/images/hero-climatisation.webp";
import heroElectromenager from "@/assets/images/hero-electromenager.webp";
import heroElectroniqueTv from "@/assets/images/hero-electronique-tv.webp";
import heroMachinesACafe from "@/assets/images/hero-machines-a-cafe.webp";
import heroPartenariat from "@/assets/images/hero-partenariat.webp";
import report1 from "@/assets/images/report-1.webp";
import report2 from "@/assets/images/report-2.webp";
import report3 from "@/assets/images/report-3.webp";
import report4 from "@/assets/images/report-4.webp";
import rowClimatisation from "@/assets/images/row-climatisation.webp";
import rowElectromenager from "@/assets/images/row-electromenager.webp";
import rowElectroniqueTv from "@/assets/images/row-electronique-tv.webp";
import rowMachinesACafe from "@/assets/images/row-machines-a-cafe.webp";
import type { PhotoId } from "@/i18n/types";

interface Photo {
  src: string;
  width: number;
  height: number;
}

const portrait = { width: 1200, height: 1500 };
const row = { width: 1600, height: 1200 };
const panel = { width: 1600, height: 1000 };
const square = { width: 900, height: 900 };
const thumbnail = { width: 600, height: 600 };
const wide = { width: 1920, height: 1080 };

/** Every site photo with its intrinsic size. Alt texts live in the i18n copy, under the same ids. */
export const photos: Record<PhotoId, Photo> = {
  "about-hero": { src: aboutHero, width: 1920, height: 1080 },
  "atelier-1": { src: atelier1, ...square },
  "atelier-2": { src: atelier2, ...square },
  "atelier-3": { src: atelier3, ...square },
  "atelier-4": { src: atelier4, ...square },
  "blog-climatisation": { src: blogClimatisation, ...wide },
  "blog-machines-a-cafe": { src: blogMachinesACafe, ...wide },
  "blog-sav-marques": { src: blogSavMarques, ...wide },
  "audience-marques": { src: audienceMarques, ...panel },
  "audience-particuliers": { src: audienceParticuliers, ...panel },
  "hero-climatisation": { src: heroClimatisation, ...portrait },
  "hero-electromenager": { src: heroElectromenager, ...portrait },
  "hero-electronique-tv": { src: heroElectroniqueTv, ...portrait },
  "hero-machines-a-cafe": { src: heroMachinesACafe, ...portrait },
  "hero-partenariat": { src: heroPartenariat, ...portrait },
  "report-1": { src: report1, ...thumbnail },
  "report-2": { src: report2, ...thumbnail },
  "report-3": { src: report3, ...thumbnail },
  "report-4": { src: report4, ...thumbnail },
  "row-climatisation": { src: rowClimatisation, ...row },
  "row-electromenager": { src: rowElectromenager, ...row },
  "row-electronique-tv": { src: rowElectroniqueTv, ...row },
  "row-machines-a-cafe": { src: rowMachinesACafe, ...row },
};
