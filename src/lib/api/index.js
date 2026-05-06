export async function createUser(data) {
    try {
        const response = await fetch('https://api.freeapi.app/api/v1/users/register', {
            method: 'POST',
            headers: {accept: 'application/json', 'content-type': 'application/json'},
            body: JSON.stringify(data),
        });
        const res = await response.json();

        if (!response.ok || res.statusCode >= 400) {
            throw new Error(res.message || "Account creation failed.");
        }

        return res.data;
    } catch (err) {
        throw new Error(err.message || "Account creation failed.");
    }
}

export async function loginUser(data) {
    if (!data) {
        throw new Error('Data is missing');
    }
    try {
        const response = await fetch('https://api.freeapi.app/api/v1/users/login', {
            method: 'POST',
            headers: {accept: 'application/json', 'content-type': 'application/json'},
            body: JSON.stringify(data),
        });
        const res = await response.json();

        if (!response.ok || res.statusCode >= 400) {
            throw new Error(res.message || "Login failed.");
        }

        return res.data;
    } catch (err) {
        throw new Error(err.message || "Login failed.");
    }
}


export async function getUser(cookie) {
    if (!cookie) {
        throw new Error('Cookie is missing');
    }


    const url = 'https://api.freeapi.app/api/v1/users/current-user';
    const options = {method: 'GET', headers: {accept: 'application/json', Authorization: `Bearer ${cookie}`}};

    try {
        const response = await fetch(url, options);
        return await response.json();
    } catch (error) {
        console.error(error);
        throw error;
    }
}

