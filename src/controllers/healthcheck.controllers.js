import {ApiResponse} from '../utils/apiresponse.js';
import {asyncHandler} from '../utils/async-handler.js';

const healthCheck = asyncHandler(async (req, res) => {
    res.status(200).json(new ApiResponse(200, {message:'Service is up and running'}));
});



// const healthCheck = async (req, res, next) => {
//     try {
//         res.status(200).json(new ApiResponse(200, {message:'Service is up and running'}));
//     } catch (error) {
//         next(error);
//     }
// };

export {healthCheck};