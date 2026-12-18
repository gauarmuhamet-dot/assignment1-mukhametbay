const { randomUUID } = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateMovie } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

// GET all movies
async function getMovies(req, res, url) {
    let movies = await readAll();

    const genre = url.searchParams.get('genre');

    if (genre !== null) {
        movies = movies.filter(movie =>
            movie.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: movies.length,
        data: movies
    });
}

// GET one movie
async function getMovie(req, res, id) {
    const movies = await readAll();
    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        return sendError(res, 404, 'Movie not found');
    }

    sendJson(res, 200, { data: movie });
}

// POST create movie
async function createMovie(req, res) {
    const body = await parseBody(req);

    if (body === null) {
        return sendError(res, 400, 'Invalid JSON body');
    }

    const { errors, validData } = validateMovie(body);

    if (errors.length > 0) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const movies = await readAll();
    const now = new Date().toISOString();

    const movie = {
        id: randomUUID(),
        ...validData,
        createdAt: now,
        updatedAt: now
    };

    movies.push(movie);
    await writeAll(movies);

    sendJson(res, 201, { data: movie }, {
        Location: `/api/movies/${movie.id}`
    });
}

// PUT replace movie
async function replaceMovie(req, res, id) {
    const movies = await readAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Movie not found');
    }

    const body = await parseBody(req);

    if (body === null) {
        return sendError(res, 400, 'Invalid JSON body');
    }

    const { errors, validData } = validateMovie(body);

    if (errors.length > 0) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const movie = {
        id: movies[index].id,
        ...validData,
        createdAt: movies[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    movies[index] = movie;
    await writeAll(movies);

    sendJson(res, 200, { data: movie });
}

// PATCH update movie
async function updateMovie(req, res, id) {
    const movies = await readAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Movie not found');
    }

    const body = await parseBody(req);

    if (body === null) {
        return sendError(res, 400, 'Invalid JSON body');
    }

    const { errors, validData } = validateMovie(body, true);

    if (errors.length > 0) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const movie = {
        ...movies[index],
        ...validData,
        updatedAt: new Date().toISOString()
    };

    movies[index] = movie;
    await writeAll(movies);

    sendJson(res, 200, { data: movie });
}

// DELETE movie
async function deleteMovie(req, res, id) {
    const movies = await readAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Movie not found');
    }

    movies.splice(index, 1);
    await writeAll(movies);

    res.writeHead(204);
    res.end();
}

module.exports = {
    getMovies,
    getMovie,
    createMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
};
