class ApiResponse {
    constructor(statuscode, message, data = "sucess") {
        this.statuscode = statuscode;
        this.message = message;
        this.data = data;
        this.success = statuscode < 400;
    }
}
export {ApiResponse};