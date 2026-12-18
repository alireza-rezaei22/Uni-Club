import OstadsFilter from "@/Components/ostadsFilter/OstadsFilter";
import OstadsList from "@/Components/ostadsList/OstadsList";
import PopUp from "@/Components/popUp/PopUp";
import { SearchX } from "lucide-react";

export default async function ostads() {

  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/ostads`, { next: { revalidate: 300 } })
  const ostadsArray = await res.json()
  if (!res.ok) {
      return (
        <PopUp Icon={SearchX} msg={'اتصال برقرار نشد'} />
      );
    }
  return (
    <>
      <main className="flex flex-col items-start md:flex-row md:mx-[5%] p-5">
        <aside className="md:w-1/5 md:h-fit md:flex-col md:items-start md:m-2  md:space-y-2">
          <OstadsFilter />
        </aside>
        <OstadsList ostadsArray={ostadsArray}/>
      </main>
    </>
  );
}
