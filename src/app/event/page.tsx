// "use client";
import { Briefcase, Users2, MapPin, Heart } from "lucide-react";
import DesktopNavigation from "@/components/home/DesktopNavigation";
import ScrollableImageGallery from "@/components/ui/ImageScroll"; // Assuming you have this component
import CategorySelection from "@/components/event/CategorySelection";
import { SearchCategory } from "@/components/event/searchCategory";
import { SubcategoriesSelector } from "@/components/event/Subcategory";
import { Planner } from "@/components/event/Planner";
import { planners, eventImages } from "@/lib/data";






export default function EventPlanner() {
  // const [selectedCategory, setSelectedCategory] = useState<string>("Photographers");

  return (
    <div>

      <DesktopNavigation scroll={true} />
      <ScrollableImageGallery imageClassName="rounded-none" className="mt-20" images={eventImages} />
      <CategorySelection />
      <SearchCategory />
      <SubcategoriesSelector />
      <div>
        <h4 className="mb-3 text-white mt-8 font-semibold">13 Event Planner to Discover</h4>
        <div className="grid gap-6">
          {planners.map(event => (
            <Planner key={event.id} {...event} />
          ))}
        </div>
      </div>

    </div>
  )
}