export default {
    async fetch(request): Promise<Response> {
        const url = new URL(request.url);
        return Response.redirect(`https://padow.dev${url.pathname}${url.search}`, 301);
    },
} satisfies ExportedHandler;
