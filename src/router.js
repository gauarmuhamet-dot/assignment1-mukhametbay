const {
    getMovies,
    getMovie,
    createMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
} = require('./handlers');

const { sendJson, sendError } = require('./utils');

async function router(req, res) {
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    const method = req.method;

    // API information
    if (pathname === '/') {
        if (method === 'GET') {
            return sendJson(res, 200, {
                data: {
                    name: 'Mukhametbay Gauhar',
                    group: 'SE-2535',
                    variant: 2,
                    resource: 'Movies',
                    endpoints: [
                        'GET /',
                        'GET /api/movies',
                        'GET /api/movies/:id',
                        'POST /api/movies',
                        'PUT /api/movies/:id',
                        'PATCH /api/movies/:id',
                        'DELETE /api/movies/:id'
                    ]
                }
            });
        }

        res.setHeader('Allow', 'GET');
        return sendError(res, 405, 'Method not allowed');
    }

    // Collection routes
    if (pathname === '/api/movies') {
        if (method === 'GET') {
            return getMovies(req, res, url);
        }

        if (method === 'POST') {
            return createMovie(req, res);
        }

        res.setHeader('Allow', 'GET, POST');
        return sendError(res, 405, 'Method not allowed');
    }

    // Individual movie routes
    const match = pathname.match(/^\/api\/movies\/([^/]+)$/);

    if (match) {
        const id = match[1];

        switch (method) {
            case 'GET':
                return getMovie(req, res, id);

            case 'PUT':
                return replaceMovie(req, res, id);

            case 'PATCH':
                return updateMovie(req, res, id);

            case 'DELETE':
                return deleteMovie(req, res, id);

            default:
                res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
                return sendError(res, 405, 'Method not allowed');
        }
    }

    return sendError(res, 404, 'Route not found');
}

module.exports = router;
