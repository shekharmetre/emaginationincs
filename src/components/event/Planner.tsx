import Image from "next/image";
import Link from "next/link";
import { MessageCircleCode } from "lucide-react";
import Button from "@/components/buttons/Button";
import { PlannerProps } from "@/lib/types";


export function Planner({ id, title, images, features, highlights, phone }: PlannerProps) {
  return (
    <div key={id} className="text-[#7A7A73] grid place-content-center mt-5 items-center shadow m-1 p-2 py-5 shadow-black border-2 rounded-md">
      <div>
        {/* Image scroll */}
        <div className="flex overflow-x-auto gap-2 no-scrollbar px-1">
          {images.map((img, i) => (
            <div
              key={i}
              className="flex-none w-[40%] sm:w-[250px] rounded-xl overflow-hidden shadow-md"
            >
              <Image
                src={img}
                alt={`${title}-${i}`}
                width={300}
                height={200}
                className="w-full h-36 object-cover"
              />
            </div>
          ))}
        </div>

        {/* Title */}
        <div className="mt-3">
          <h1 className="text-[18px] font-semibold">{title}</h1>
        </div>

        {/* Features */}
        <div className="mt-2 text-[10px] font-semibold text-white/60 leading-relaxed">
          {features.map((feature, i) => (
            <span key={i} className="mr-3">
              <span className="text-orange-500">•</span> {feature}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mt-4">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-2 rounded-xl"
            >
              <h.icon className={`w-4 h-4 ${h.color}`} />
              <p className="text-xs font-semibold text-white/60">{h.title}</p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 pr-8 gap-3 mt-6">
          {/* Discuss Now */}
          <Link href={`/explore/${id}`}>
            <Button
              className="flex items-center gap-3 text-left p-2 rounded-2xl border border-white/10 shadow-md transition-all"
              aria-label="Discuss instantly via chat"
            >
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 p-2 rounded-full text-white">
                <MessageCircleCode className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-[12px] font-semibold text-white">Explore</h3>
                <p className="text-[10px] text-white/70">View details</p>
              </div>
            </Button>
          </Link>

          {/* Call Now */}
          <a href={`tel:${phone}`}>
            <Button
              className="flex items-center gap-3 text-left p-3 rounded-2xl border border-white/10 shadow-md transition-all"
              aria-label="Call now for free"
            >
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 p-2 rounded-full text-white">
                <MessageCircleCode className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white">Call Now</h3>
                <p className="text-xs text-white/70">Free</p>
              </div>
            </Button>
          </a>
        </div>
      </div>

      <div className="flex justify-center mt-4">
        <Link href={`explore/${id}`} className="border-b-2 border-dotted border-[#FF714B] text-[#FF714B]">
          Explore all features
        </Link>
      </div>
    </div>
  );
}
