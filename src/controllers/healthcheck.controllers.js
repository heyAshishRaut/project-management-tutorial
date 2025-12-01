import { ApiResponse } from "../utils/api-response.js"
import { asyncHandler } from "../utils/async-handler.js"

// const healthCheck = await (req, res, next) => {
//     try {
//         const user = await getUserFromDB()
//
//         res.status(200).json(new ApiResponse(200, { message: 'Health Check Response' }))
//     } catch (e) {
//         next(e)
//     }
// }

const healthCheck = asyncHandler(async (req, res) => {
    res.status(200).json(
        new ApiResponse(200, { message: 'Server is running' })
    )
})

export { healthCheck }