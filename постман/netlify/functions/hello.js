exports.handler = async () => {
    console.log('✅ Функция hello вызвана!');

    return {
        statusCode: 200,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({
            message: 'Привет мир!',
            timestamp: new Date().toISOString(),
            status: 'Успех! Netlify Functions работают! 🎉'
        }),
    };
};