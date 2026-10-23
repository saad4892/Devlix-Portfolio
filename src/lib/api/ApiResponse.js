import { NextResponse } from "next/server";

export class ApiResponse {
  static success(data = null, message = "Success", status = 200, meta = null) {
    const body = {
      success: true,
      message,
      data,
    };

    if (meta) {
      body.meta = meta;
    }

    return NextResponse.json(body, { status });
  }

  static created(data = null, message = "Created successfully") {
    return ApiResponse.success(data, message, 201);
  }

  static error(message = "Something went wrong", status = 500, errors = null) {
    const body = {
      success: false,
      message,
    };

    if (errors) {
      body.errors = errors;
    }

    return NextResponse.json(body, { status });
  }

  static fromError(error) {
    const raw = String(error?.message || "");

    const missingEnv = raw.match(/Missing required environment variable:\s*(\w+)/i);
    if (missingEnv) {
      return ApiResponse.error(
        `Server misconfigured: set ${missingEnv[1]} in Netlify → Environment variables, then redeploy.`,
        500
      );
    }

    const isDb =
      error?.name === "MongooseServerSelectionError" ||
      error?.name === "MongoServerSelectionError" ||
      /ECONNREFUSED|ENOTFOUND|querySrv|MongoNetworkError|timed out/i.test(raw);

    if (isDb) {
      return ApiResponse.error(
        "Database unavailable. Check MONGODB_URI and Atlas Network Access (0.0.0.0/0).",
        503
      );
    }

    const status = error?.statusCode || 500;
    const message =
      error?.isOperational || error?.name === "ValidationError"
        ? error.message
        : process.env.NODE_ENV === "production"
          ? "Internal server error"
          : error?.message || "Internal server error";

    const errors = error?.errors || null;
    return ApiResponse.error(message, status, errors);
  }
}
