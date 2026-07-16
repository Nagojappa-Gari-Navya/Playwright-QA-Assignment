const { test, expect } = require('@playwright/test');

test('API Assignment - ReqRes User Management', async ({ request }) => {

    // Create User (POST)
    const createResponse = await request.post('https://reqres.in/api/users', {
        data: {
            name: "navya2026",
            job: "QA Automation Intern"
        }
    });

    // Validate status code
    expect(createResponse.status()).toBe(201);

    const createData = await createResponse.json();

    // Store created user id
    const userId = createData.id;

    console.log("Created User ID:", userId);


    // Get User Details (GET)
    const getResponse = await request.get(
        'https://reqres.in/api/users/${userId}',
    );

    console.log("GET Status:", getResponse.status());

    // Validate response
    expect(getResponse.status()).toBe(200);


    // Update User (PUT)
    const updateResponse = await request.put(
        'https://reqres.in/api/users/${userId}',
        {
            data: {
                name: "Navya Updated",
                job: "QA Engineer"
            }
        }
    );

    // Validate update status
    expect(updateResponse.status()).toBe(201);

    const updateData = await updateResponse.json();

    console.log("Updated Name:", updateData.name);

    // Validate updated name
    expect(updateData.name).toBe("Navya Updated");

});