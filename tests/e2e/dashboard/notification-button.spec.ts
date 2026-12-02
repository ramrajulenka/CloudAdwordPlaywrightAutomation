
import { test } from "../../fixtures/test-fixtures";
import { testData } from "../../test-data/deshboard-data";

test("Verify Notification Button Functionality", async ({ dashboard, util }) => {

  // Step 1: Launch the Dashboard
  await dashboard.launchDashboard();

  // Step 2: Verify Notification Icon is visible
  await util.assert.toBeVisible(dashboard.notificationIcon);

  // Step 3: Click the Notification Icon
  await util.action.clickElement(dashboard.notificationIcon);

  // Step 4: Verify Notification Popup Header
  await util.assert.toHaveText(
    dashboard.notificationPopupHeader,
    testData.Notification.text
    
  );

});
