function sendJson(res, status, data, headers = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

function sendError(res, status, message, details) {
    const error = {
        status,
        message
    };

    if (details !== undefined) {
        error.details = details;
    }

    sendJson(res, status, { error });
}

async function parseBody(req) {
    let body = '';

    for await (const chunk of req) {
        body += chunk.toString();
    }

    try {
        const data = JSON.parse(body);

        if (
            data === null ||
            typeof data !== 'object' ||
            Array.isArray(data)
        ) {
            return null;
        }

        return data;
    } catch {
        return null;
    }
}

module.exports = {
    sendJson,
    sendError,
    parseBody
};
