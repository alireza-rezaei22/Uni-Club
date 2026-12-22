import connectToDB from "@/configs/DB";
import globalModel from "@/model/global";
import authorizUser from "@/utils/authorizUser";

export async function PATCH(req) {
    const userInfo = await authorizUser()
    if (userInfo) {
        if (userInfo?.role == 'admin') {
            const { isSnowFallActive } = await req.json()
            await connectToDB()
            try {
                const isSnowFallActiveRes = await globalModel.findOneAndUpdate(
                    {},
                    { isSnowFallActive },
                    { new: true, upsert: true }
                ).select('-_id -__v')
                return Response.json(isSnowFallActiveRes, { status: 200 })
            } catch {
                return Response.json({ error: 'اشکالی پیش آمد لطفا دوباره تلاش کنید' }, { status: 500 })
            }
        } else {
            return Response.json({ error: 'یافت نشد یا دسترسی ندارید' }, { status: 403 })
        }

    }
}