// OAuth callback page - receives token from backend and sends to opener window
"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function GoogleCallbackContent() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const accessToken = searchParams.get("accessToken");
    const email = searchParams.get("email");
    const name = searchParams.get("name");
    const picture = searchParams.get("picture");
    const error = searchParams.get("error");

    if (error) {
      // Send error to opener
      window.opener?.postMessage(
        { type: "GOOGLE_AUTH_ERROR", error },
        window.location.origin
      );
      window.close();
      return;
    }

    if (accessToken && email) {
      // Send success to opener
      window.opener?.postMessage(
        {
          type: "GOOGLE_AUTH_SUCCESS",
          payload: {
            accessToken,
            user: { email, name, picture },
          },
        },
        window.location.origin
      );
      window.close();
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <svg
          className="animate-spin h-10 w-10 text-blue-600 mx-auto mb-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <p className="text-gray-600">Đang xử lý đăng nhập...</p>
      </div>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <p>Đang tải...</p>
        </div>
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  );
}
