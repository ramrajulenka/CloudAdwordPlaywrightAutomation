
import { test } from "../../fixtures/test-fixtures";
import { testData } from "../../test-data/login-data";

test("Verify Login With Invalid OTP", async ({ loginPage, util }) => {

  //Launch the application
  await loginPage.launchWeb();

  //Enter valid email address
  await util.action.enterText(
    loginPage.emailInput,
    testData.testAccountOne.username
  );

  //Enter valid password
  await util.action.enterText(
    loginPage.passwordInput,
    testData.testAccountOne.password
  );

  //Click the Login button
  await util.action.clickElement(loginPage.loginButton);

  // Enter an invalid OTP
  await util.action.enterText(
    loginPage.otpInput,
    util.data.randomInvalidOtp()
  );

  //Click the Submit button
  await util.action.clickElement(loginPage.submitButton);

  //Verify the invalid OTP error message
  await util.assert.toHaveText(
    loginPage.toastNotification,
    testData.validationMessages.withInvalidOtp
  );

});
