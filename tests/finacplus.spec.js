const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('UI Assignment - DemoQA Book Store', async ({ page }) => {

    // Open DemoQA Login Page
    await page.goto('https://demoqa.com/');

    // Login
    await page.locator('#userName').fill('navya2026');
    await page.locator('#password').fill('Navya@1234');
    await page.locator('#login').click();

    // Validate Username
    await expect(page.locator('#userName-value')).toHaveText('navya2026');

    // Validate Logout Button
    await expect(page.locator('#submit')).toHaveText("Log out");

    // Click Book Store
    await page.getByRole('button', { name: 'Go To Book Store' }).click();

    // Wait for search box
    await expect(page.locator('#searchBox')).toBeVisible();

    // Search Book
    await page.locator('#searchBox').fill('Learning JavaScript Design Patterns');

    // Validate Book
    await expect(page.getByText('Learning JavaScript Design Patterns')).Visible();

    // Open the book details page
    await page.getByText('Learning JavaScript Design Patterns').click();

    // Wait for the details table to load
    await page.waitForSelector('#title-wrapper');

    // Get Title
    const title = await page.locator('#userName-value').nth(0).textContent();

    // Get Author
    const author = await page.locator('#userName-value').nth(1).textContent();

    // Get Publisher
    const publisher = await page.locator('#userName-value').nth(2).textContent();

    console.log('Title:', title);
    console.log('Author:', author);
    console.log('Publisher:', publisher);

    // Write the details to a file
    fs.writeFileSync(
        'BookDetails.txt',
        'Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}'
    );

    // Go back to the profile page
    await page.goBack();

    // Wait for the page to load
    await page.waitForLoadState('networkidle');

    // Logout
    await page.locator('#submit').click();

});