const {test, expect} = require('@playwright/test')

test ('Interact with iFrame content', async ({page})=>{
    await page.goto('http://127.0.0.1:5500/html/iframe-example.html');
    
    const frame = await page.frame({name:'testFrame'});
    await expect(frame.locator('text=Inside the iframe')).toBeVisible();

    await frame.click('#clickMe');

    const message = frame.locator('#message');
    await expect(message).toBeVisible();
    await expect(message).toHaveText("You clicked the button!");
});