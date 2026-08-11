export default {
  async fetch(request, env) {
    // Try to serve the static asset
    let response = await env.ASSETS.fetch(request);

    // If the file is not found, return a custom 404
    if (response.status === 404) {
      return new Response("File not found", { status: 404 });
    }

    return response;
  },
};
