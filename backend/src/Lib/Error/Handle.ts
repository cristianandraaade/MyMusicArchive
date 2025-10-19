import AppError from "./AppError.js";

type errorInfo = {
    json: object, 
    statusCode: number 
}

const handleError = (errorObj: Error): errorInfo => {
    if (errorObj instanceof AppError) {
        return {
            json: {
                status: false,
                message: errorObj.message
            },
            statusCode: errorObj.status_code
        }
    }
    console.log(errorObj);
    return {
        json: {
            status: false,
            message: errorObj.message || "Erro desconhecido!"
        },
        statusCode: 500
    }
}

export default handleError;