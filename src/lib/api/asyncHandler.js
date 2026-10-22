import { ApiResponse } from "@/lib/api/ApiResponse";
import { AppError } from "@/lib/api/errors";

export function asyncHandler(handler) {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error?.name === "ValidationError" && error?.errors) {
        const fieldErrors = Object.fromEntries(
          Object.entries(error.errors).map(([key, value]) => [
            key,
            value.message,
          ])
        );
        return ApiResponse.fromError(
          new AppError("Validation failed", 422, fieldErrors)
        );
      }

      if (error?.code === 11000) {
        return ApiResponse.error("Duplicate entry already exists", 409);
      }

      console.error("[API Error]", error);
      return ApiResponse.fromError(error);
    }
  };
}
