import OstadsFilter from "@/Components/ostadsFilter/OstadsFilter";
import OstadsList from "@/Components/ostadsList/OstadsList";
import PopUp from "@/Components/popUp/PopUp";
import connectToDB from "@/configs/DB";
import commentModel from "@/model/comment";
import ostadModel from "@/model/ostad";
import { SearchX } from "lucide-react";

export const revalidate = 300

export default async function ostads() {
  let ostadsCount = null;
  let ostadItems = null
  
  try {
    await connectToDB()
    let ostadsArray = await ostadModel.find({}, '-__v -courses -registrarId').limit(8).lean()
    ostadsCount = await ostadModel.countDocuments()
    const commentsCounts = await commentModel.aggregate([
      { $match: { ostadId: { $in: ostadsArray.map(i => i._id) } } },
      { $group: { _id: "$ostadId", count: { $sum: 1 } } },
    ]);
    
    const countMap = new Map(commentsCounts.map(c => [c._id.toString(), c.count]));
    ostadItems = ostadsArray.map((item) => ({
      ...item,
      _id: item._id.toString(),
      commentsCount: countMap.get(item._id) ?? 0,
    }));
  } catch {
    return <PopUp Icon={SearchX} msg={"اتصال برقرار نشد"} />;
  }
  return (
    <>
      <main className="flex flex-col items-start md:flex-row md:mx-[5%] p-5">
        <aside className="md:w-1/5 md:h-fit md:flex-col md:items-start md:m-2  md:space-y-2">
          <OstadsFilter />
        </aside>
        <OstadsList ostadItems={ostadItems} ostadsCountProp={ostadsCount} />
      </main>
    </>
  );
}
