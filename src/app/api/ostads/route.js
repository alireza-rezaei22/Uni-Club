import connectToDB from "@/configs/DB";
import commentModel from "@/model/comment";
import ostadModel from "@/model/ostad";

export async function GET(request) {
    try {
        await connectToDB()
        const ostads = await ostadModel.find({}, '-__v').limit(8).lean()
        const ostadsCount = await ostadModel.countDocuments().lean()
        const getItems = await Promise.all(
            ostads.map(async (item) => {
                const count = await commentModel.countDocuments({ ostadId: item._id }).lean()
                return { ...item, commentsCount: count }
            })
        )
        return Response.json({ ostadsItems: getItems, ostadsCount, msg: 'لیست کاربران دریافت شد', status: 200 })
    } catch (error) {
        console.log(error);
        return Response.json({ error: 'خطایی سمت سرور پیش آمد', status: 500 })
    }
}

export async function POST(request) {
    await connectToDB()
    const filters = await request.json()

    const { order, degrees, category, currentPage = 1 } = filters
    const pageSize = 8
    const page = Number(currentPage) || 1

    const query = {}
    if (category && category !== '-1') query.category = category
    if (degrees && degrees.length > 0) query.degree = { $in: degrees }

    const filteredOstadsCount = await ostadModel.countDocuments(query).lean()

    const filteredOstads = await ostadModel
        .find(query)
        .sort(order || {})
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .lean()

    const filteredOstadItems = await Promise.all(
        filteredOstads.map(async (item) => {
            const count = await commentModel
                .countDocuments({ ostadId: item._id })
                .lean()
            return { ...item, commentsCount: count }
        })
    )

    return Response.json({ filteredOstadItems, filteredOstadsCount })
}