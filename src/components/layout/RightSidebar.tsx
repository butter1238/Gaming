import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const RightSidebar = () => {
    const casinoImages = PlaceHolderImages.filter(img => img.id.startsWith("casino-"));
  return (
    <aside className="space-y-4">
      
    </aside>
  );
};

export default RightSidebar;
