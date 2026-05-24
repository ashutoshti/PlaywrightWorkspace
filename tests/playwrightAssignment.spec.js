const{test,expect} = require('@playwright/test');

test('Playwright Assignment Register', async ({ page }) => {
    await page.goto('https://eventhub.rahulshettyacademy.com/login'); 

    //Verifying the heading of the page
    await page.getByText('Register', { exact: true }).isVisible();

    //Clicking on Register button
    await page.getByText('Register', { exact: true }).click();

    //Verifying the heading of the page
    await page.getByText('Create your account', { exact: true }).isVisible();


    //Filling the form
    const randomEmail = `abcJohn${Math.floor(Math.random() * 1000)}@abc.com`;
    console.log(`Random Email: ${randomEmail}`);

    await page.getByPlaceholder('you@email.com').fill(randomEmail);
    await page.getByTestId('register-password').fill('John@123');
    await page.getByPlaceholder('Repeat your password').fill('John@123');
    await page.getByText('Create Account', { exact: true }).click();

    //verifying the success Login by checking the presence of a specific element on the dashboard
    await (page.getByText("Browse Events →", { exact: true })).isVisible();

    await page.pause();
});