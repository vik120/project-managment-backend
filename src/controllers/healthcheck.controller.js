import ApiResponse from "../utils/api-response.js";

const healthCheck = (req, res) => {
    try{
        res.status(200).json(
            new ApiResponse(200, 'server is running', {
                message: 'server is running'
            })
        )
    } catch(error){
        console.log(error);
        // res.status(500).json(
        //     new ApiResponse(500, 'server is not running', {
        //         message: 'server is not running'
        //     })
        // )
        next(error)
        process.exit(1)
    }
}

export {healthCheck}