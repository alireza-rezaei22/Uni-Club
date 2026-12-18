import connectToDB from "@/configs/DB";
import productModel from "@/model/product";

export async function GET(request) {
    try {
        await connectToDB()
        const productsItems = await productModel.find({}, '-__v').limit(8).lean()
        const productsCount = await productModel.countDocuments().lean()
        return Response.json({ productsItems, productsCount, status: 200 })
    } catch (error) {
        console.log(error);
        return Response.json({ error: 'خطایی سمت سرور پیش آمد', status: 500 })
    }
}

export async function POST(request) {
    await connectToDB()
    const filters = await request.json()
    const { order, price, condition, city, category,  currentPage = 1 } = filters
    const pageSize = 8
    const page = Number(currentPage) || 1

    const query = {}
    if (category && category !== '-1') query.category = category

    // if (city && city !== '-1') query.city = city
    if (price) {
        query.price = {}
        if (price?.from) query.price.$gte = +price.from
        if (price?.to) query.price.$lte = +price.to
        if (Object.keys(query.price).length === 0) delete query.price
    }
    if (condition) query.condition = condition

    const filteredProductsCount = await productModel.countDocuments(query).lean()

    const filteredProductsItems = await productModel
        .find(query)
        .sort(order || {})
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .lean()

    return Response.json({ filteredProductsItems, filteredProductsCount } )
}