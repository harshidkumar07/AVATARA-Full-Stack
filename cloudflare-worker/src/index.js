const BACKEND_URL = "https://avatara-backend.onrender.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Forward API requests to the Spring Boot backend.
    if (url.pathname.startsWith("/api/")) {
      const backendUrl = new URL(
        url.pathname + url.search,
        BACKEND_URL
      );

      const backendRequest = new Request(backendUrl, request);

      return fetch(backendRequest);
    }

    // Serve the existing frontend files.
    return env.ASSETS.fetch(request);
  },
};
