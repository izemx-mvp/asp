import { motion } from "framer-motion";

import { photos } from "@/data/photos";
import { useCopy } from "@/i18n";
import type { PhotoId } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface Props {
  id: PhotoId;
  /** Sets the crop: include an aspect-* class. */
  className?: string;
  /** For the photo at the top of a page: loads at once, with high priority. */
  priority?: boolean;
}

export function Photo({ id, className, priority = false }: Props) {
  const { copy } = useCopy();
  return (
    <img
      {...photos[id]}
      alt={copy.photos[id]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("block h-auto w-full object-cover", className)}
    />
  );
}

/** Portrait photo at the top of a page. It rises like other reveals but never fades, so it paints immediately. */
export function HeroPhoto({ id }: { id: PhotoId }) {
  return (
    <motion.div
      initial={{ y: 20 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <Photo id={id} priority className="aspect-4/5 rounded-3xl" />
    </motion.div>
  );
}
