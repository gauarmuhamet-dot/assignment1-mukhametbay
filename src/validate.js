function validateMovie(data, partial = false) {
    const errors = [];
    const validData = {};
    const currentYear = new Date().getFullYear();

    // Validate title
    if (Object.hasOwn(data, 'title')) {
        if (
            typeof data.title !== 'string' ||
            data.title.trim() === ''
        ) {
            errors.push('title must be a non-empty string');
        } else {
            validData.title = data.title.trim();
        }
    } else if (!partial) {
        errors.push('title is required');
    }

    // Validate genre
    if (Object.hasOwn(data, 'genre')) {
        if (
            typeof data.genre !== 'string' ||
            data.genre.trim() === ''
        ) {
            errors.push('genre must be a non-empty string');
        } else {
            validData.genre = data.genre.trim();
        }
    } else if (!partial) {
        errors.push('genre is required');
    }

    // Validate year
    if (Object.hasOwn(data, 'year')) {
        if (
            !Number.isInteger(data.year) ||
            data.year < 1888 ||
            data.year > currentYear
        ) {
            errors.push(
                `year must be an integer between 1888 and ${currentYear}`
            );
        } else {
            validData.year = data.year;
        }
    }

    // Validate rating
    if (Object.hasOwn(data, 'rating')) {
        if (
            typeof data.rating !== 'number' ||
            !Number.isFinite(data.rating) ||
            data.rating < 0 ||
            data.rating > 10
        ) {
            errors.push('rating must be a number between 0 and 10');
        } else {
            validData.rating = data.rating;
        }
    }

    return { errors, validData };
}

module.exports = { validateMovie };
