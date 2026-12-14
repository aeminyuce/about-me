const serviceHeaders = Object.freeze({
    'apikey': import.meta.env.APP_API_KEY ?? '',
    'Content-Type': 'application/json',
});

const errorHandler = (err: unknown) => {
    const status = typeof err === 'object' && err !== null && 'status' in err;
    const code = String(status);

    if (code === 'apiError' && window.location.pathname !== '/ApiError') {
        window.location.href = '/ApiError';
    }

    if (code.startsWith('4') && window.location.pathname !== '/NotFound') {
        window.location.href = '/NotFound';
    }

    if (code.startsWith('5') && window.location.pathname !== '/ServerError') {
        window.location.href = '/ServerError';
    }
}

export default class Service {
    get = async (url: string, params?: string) => {
        if (params) url += params;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: serviceHeaders,
            });

            if (!response.ok) errorHandler(response.status);
            return await response.json();

        } catch (err: unknown) {
            errorHandler('apiError');
            // run error logger (optional)
        }
    }

    post = async (url: string, body?: unknown, retries: number = 3) => {
        const headers = {
            ...serviceHeaders,
            ...{ 'Idempotency-Key': crypto.randomUUID() },
        };

        for (let attempt = 0; attempt < retries; attempt++) {
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: headers,
                    body: body ? JSON.stringify(body) : undefined,
                });

                if (!response.ok) errorHandler(response.status);
                return await response.json();

            } catch (err: unknown) {
                const status = typeof err === 'object' && err !== null && 'status' in err;

                if (attempt < retries - 1 && ((typeof status === 'number' && status >= 500) || !status)) {
                    const backoff = 2 ** attempt * 100; // 100ms, 200ms, 400ms...
                    await new Promise((r) => setTimeout(r, backoff));

                    continue;
                }

                errorHandler('apiError');
                // run error logger (optional)
            }
        }
    }
}