import { Builder, By, until, WebDriver } from 'selenium-webdriver';
import 'chromedriver'; // IMPORTANT

interface UserCredentials {
    username: string;
    password_plain: string;
}

async function loginTest(driver: WebDriver, credentials: UserCredentials): Promise<void> {
    await driver.get('http://localhost:3000/login');

    // Wait for username field
    const usernameInput = await driver.wait(
        until.elementLocated(By.id('username')),
        5000
    );
    await usernameInput.clear();
    await usernameInput.sendKeys(credentials.username);

    // Wait for password field
    const passwordInput = await driver.wait(
        until.elementLocated(By.id('password')),
        5000
    );
    await passwordInput.clear();
    await passwordInput.sendKeys(credentials.password_plain);

    // Wait and click login button
    const loginButton = await driver.wait(
        until.elementLocated(By.id('loginButton')),
        5000
    );
    await loginButton.click();

    // Verify login success (URL change)
    await driver.wait(until.urlContains('/dashboard'), 5000);

    console.log("✅ Login successful");
}

// Run test
(async function runTest() {
    let driver: WebDriver = await new Builder().forBrowser('chrome').build();

    try {
        await loginTest(driver, {
            username: 'testuser',
            password_plain: 'password123'
        });
    } catch (error) {
        console.error("❌ Test failed:", error);
    } finally {
        await driver.quit();
    }
})();
