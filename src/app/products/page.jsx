import Category from "@/Components/category/Category";
import Products from "@/Components/products/Products";
import Filter from "@/Components/filter/Filter";
import { SearchX } from "lucide-react";
import PopUp from "@/Components/popUp/PopUp";
import productModel from "@/model/product";
import connectToDB from "@/configs/DB";

export const revalidate = 300

export default async function ProductsPage() {
  let productsList = null;
  let productsCount = null;

  try {

    await connectToDB()
    productsList = await productModel.find({}, '-__v').limit(8).lean()
    productsList = productsList.map((item) => ({
      ...item,
      _id: item._id.toString(),
      ownerId: item.ownerId.toString(),
    }));
    productsCount = await productModel.countDocuments().lean()
  } catch {
    return <PopUp Icon={SearchX} msg={"اتصال برقرار نشد"} />;
  }

  return (
    <>
      <main className="flex flex-col items-start md:flex-row md:mx-[5%] p-5">
        <aside className="md:w-1/5 md:h-fit md:flex-col md:items-start md:m-2  md:space-y-2">
          <Category />
          <Filter />
        </aside>
        <Products productsList={productsList} productsCount={productsCount} />
      </main>
    </>
  );
}
