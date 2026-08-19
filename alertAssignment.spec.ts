import {test,expect} from "@playwright/test";

test('Testing Alerts', async ({ page }) => {
    //Launching url
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    //Clicking the specific alert based on type of alerts
     page.on('dialog', async dialog => {
        //Getting dialog Type
        let dialogType = dialog.type(); 
        console.log(dialogType);
        switch (dialogType) {
            case "alert":
                console.log(dialog.message())
                expect(dialog.message()).toBe("I am a JS Alert")
                await dialog.accept();
                break;
            case "confirm":
                console.log(dialog.message())
                expect(dialog.message()).toBe("I am a JS Confirm")
                await dialog.dismiss()
                break;
            case "prompt":
                console.log(dialog.message())
                expect(dialog.message()).toBe("I am a JS prompt")
                await dialog.accept("Sdghfjh")
                break;    
            default:
                await dialog.dismiss()
                
        }
     }

     )

     //Clicking Alert 
    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    //Clicking Confirm
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
    //Clicking Prompt
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();

    
     
});