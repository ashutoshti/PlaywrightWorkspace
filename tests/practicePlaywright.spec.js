const { test, expect } = require('@playwright/test');

test('Practice Playwright Register', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    
    //Veriying the heading of the page
    await expect(page.getByRole('heading', { name: 'Log in' })).toContainText('Log in');

    //click on Register now link
    await page.locator('p.login-wrapper-footer-text').click();

    //Verifying the heading of the page
    await expect(page.getByRole('heading', { name: 'Register' })).toContainText('Register');

    //Filling the form
    await page.getByPlaceholder('First Name').fill('John');
    await page.getByLabel('Last Name').fill('Doe');
    await page.getByPlaceholder('email@example.com').fill("abcJohn"+ Math.floor(Math.random() * 1000) +"@abc.com");
    await page.getByPlaceholder('enter your number').fill('1234567890');
    await page.getByRole('combobox').selectOption('Engineer');
    await page.getByRole('radio', { name: 'Male', exact: true }).click();
    await page.getByPlaceholder('Passsword', { exact: true }).fill('John@123');
    await page.getByLabel('Confirm Password', { exact: true }).fill('John@123');
    await page.getByRole('checkbox').click();

    //Clicking on Register button   
    await page.locator('[name="login"]').click();

    //Verifying the success message
    await expect(page.getByText('Account Created Successfully', { exact: true })).toBeVisible();

});


test.only('Practice Playwright Login', async ({ page }) => {

    const productName = 'ZARA COAT 3';

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    //Veriying the heading of the page
    await expect(page.getByRole('heading', { name: 'Log in' })).toContainText('Log in');

    //Filling the login form
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('abcJohn@abc.com');
    await page.getByPlaceholder('enter your passsword', { exact: true }).fill('John@123');

    //Clicking on Login button
    await page.locator('[name="login"]').click();

    //Verifying the login success by checking the presence of a specific element on the dashboard
    console.log(`URL: ${page.url()}`);
    await expect(page).toHaveURL(/dashboard/);

    const products = page.locator('.card-body');
    const count = await products.count();

    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator('b').textContent() === productName) {
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }    

    page.locator('[routerlink="/dashboard/cart"]').click();

    //Verifying the product is added to the cart
    const cartItems = page.locator('.cartSection h3');
    const cartCount = await cartItems.count();
   

});    