import Image from "next/image";

interface BrowserMockupProps {
  imageUrl: string;
  alt: string;
}

export function BrowserMockup({ imageUrl, alt }: BrowserMockupProps) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-border/50 bg-muted/20 shadow-inner group">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
        />
        {/* Voile sombre qui s'active uniquement en mode dark */}
        <div className="absolute inset-0 bg-background/30 dark:bg-background/50 pointer-events-none mix-blend-multiply" />
      </div>
    </div>
  );
}









// import Image from "next/image";

// interface BrowserMockupProps {
//   imageUrl: string;
//   alt: string;
// }

// export function BrowserMockup({ imageUrl, alt }: BrowserMockupProps) {
//   return (
//     <div className="relative w-full rounded-xl overflow-hidden border border-border/50 bg-muted/20 shadow-inner">
//       <div className="relative aspect-video w-full overflow-hidden">
//         <Image
//           src={imageUrl}
//           alt={alt}
//           fill
//           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//           className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
//         />
//         {/* Voile léger pour intégrer l'image au thème sombre */}
//         <div className="absolute inset-0 bg-background/5 pointer-events-none" />
//       </div>
//     </div>
//   );
// }


